import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { WebPushField } from "../../src/presentation/features/reminder-composer/WebPushField";

const PUBLIC_KEY =
  "BGJzEat43kygG5G4R_C1mfaS4AIoDBYA3KLPk47UvhWrLGeRMJTdAKCVEuAQY8B00F-WChvU_jNDK8U1JQExBAI";

const SUBSCRIPTION_JSON = {
  endpoint: "https://push.example.com/send/unit-test",
  keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
};

function subscriptionInput(): HTMLInputElement {
  const input = document.querySelector<HTMLInputElement>(
    'input[name="pushSubscription"]',
  );
  if (input === null) {
    throw new Error("pushSubscription input missing");
  }
  return input;
}

describe("WebPushField", () => {
  let permission: NotificationPermission;
  let existingSubscription: {
    toJSON: () => typeof SUBSCRIPTION_JSON;
  } | null;
  let getRegistration: ReturnType<typeof vi.fn>;
  let showNotification: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    permission = "default";
    existingSubscription = null;
    showNotification = vi.fn(() => Promise.resolve());
    getRegistration = vi.fn(() =>
      Promise.resolve(
        existingSubscription === null
          ? undefined
          : {
              pushManager: {
                getSubscription: () => Promise.resolve(existingSubscription),
              },
              showNotification,
            },
      ),
    );

    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: {
        get permission() {
          return permission;
        },
        requestPermission: () => {
          permission = "granted";
          return Promise.resolve("granted" as const);
        },
      },
    });
    Object.defineProperty(window, "PushManager", {
      configurable: true,
      value: true,
    });
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration,
        register: () =>
          Promise.resolve({
            pushManager: {
              getSubscription: () => Promise.resolve(null),
              subscribe: () =>
                Promise.resolve({
                  toJSON: () => SUBSCRIPTION_JSON,
                }),
            },
            showNotification,
          }),
        ready: Promise.resolve({
          pushManager: {
            getSubscription: () => Promise.resolve(null),
            subscribe: () =>
              Promise.resolve({
                toJSON: () => SUBSCRIPTION_JSON,
              }),
          },
          showNotification,
        }),
      },
    });
  });

  afterEach(() => {
    cleanup();
    Reflect.deleteProperty(window, "Notification");
    Reflect.deleteProperty(window, "PushManager");
    Reflect.deleteProperty(navigator, "serviceWorker");
  });

  it("shows a clean enabled status without a Test again button", async () => {
    render(
      <WebPushField
        publicKey={PUBLIC_KEY}
        initialSubscription={JSON.stringify(SUBSCRIPTION_JSON)}
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("Browser notifications enabled")).toBeVisible();
    });
    expect(
      screen.getByText("This browser can receive your reminders."),
    ).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Test again" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "再次测试" }),
    ).not.toBeInTheDocument();
    expect(subscriptionInput()).toHaveValue(JSON.stringify(SUBSCRIPTION_JSON));
  });

  it("reuses an existing browser subscription when permission is already granted", async () => {
    permission = "granted";
    existingSubscription = {
      toJSON: () => SUBSCRIPTION_JSON,
    };

    render(<WebPushField publicKey={PUBLIC_KEY} />);

    await waitFor(() => {
      expect(screen.getByText("Browser notifications enabled")).toBeVisible();
    });
    expect(getRegistration).toHaveBeenCalledWith("/");
    expect(subscriptionInput()).toHaveValue(JSON.stringify(SUBSCRIPTION_JSON));
    expect(
      screen.queryByRole("button", { name: "Enable browser notifications" }),
    ).not.toBeInTheDocument();
  });

  it("falls back to the enable prompt when granted but no subscription exists", async () => {
    permission = "granted";

    render(<WebPushField publicKey={PUBLIC_KEY} />);

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Enable browser notifications" }),
      ).toBeVisible();
    });
    expect(subscriptionInput()).toHaveValue("");
  });

  it("clears a stale fieldError via onReady once the user enables notifications", async () => {
    let fieldError: readonly string[] | undefined = [
      "Enable notifications again in this browser.",
    ];
    const onReady = vi.fn(() => {
      fieldError = undefined;
    });
    const { rerender } = render(
      <WebPushField
        publicKey={PUBLIC_KEY}
        fieldError={fieldError}
        onReady={onReady}
      />,
    );

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Enable browser notifications" }),
      ).toBeVisible();
    });
    expect(
      screen.getByText("Enable notifications again in this browser."),
    ).toBeVisible();

    fireEvent.click(
      screen.getByRole("button", { name: "Enable browser notifications" }),
    );

    await waitFor(() => {
      expect(onReady).toHaveBeenCalled();
    });
    rerender(
      <WebPushField
        publicKey={PUBLIC_KEY}
        initialSubscription={JSON.stringify(SUBSCRIPTION_JSON)}
        fieldError={fieldError}
        onReady={onReady}
      />,
    );
    await waitFor(() => {
      expect(screen.getByText("Browser notifications enabled")).toBeVisible();
    });
    expect(
      screen.queryByText("Enable notifications again in this browser."),
    ).not.toBeInTheDocument();
  });

  it("keeps a fresh server pushSubscription error visible while already ready", async () => {
    render(
      <WebPushField
        publicKey={PUBLIC_KEY}
        initialSubscription={JSON.stringify(SUBSCRIPTION_JSON)}
        fieldError={["Enable notifications again in this browser."]}
      />,
    );

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Enable notifications again" }),
      ).toBeVisible();
    });
    expect(
      screen.getByText("Enable notifications again in this browser."),
    ).toBeVisible();
    expect(
      screen.queryByText("Browser notifications enabled"),
    ).not.toBeInTheDocument();
  });

  it("cancels in-flight subscription reuse on unmount", () => {
    permission = "granted";
    let resolveRegistration:
      ((value: ServiceWorkerRegistration | undefined) => void) | undefined;
    getRegistration.mockReturnValue(
      new Promise<ServiceWorkerRegistration | undefined>((resolve) => {
        resolveRegistration = resolve;
      }),
    );

    const { unmount } = render(<WebPushField publicKey={PUBLIC_KEY} />);
    unmount();

    act(() => {
      resolveRegistration?.(undefined);
    });
    expect(screen.queryByText("Browser notifications enabled")).toBeNull();
  });

  it("renders the Chinese enabled status without a retry test button", async () => {
    render(
      <WebPushField
        publicKey={PUBLIC_KEY}
        initialSubscription={JSON.stringify(SUBSCRIPTION_JSON)}
        locale="zh-CN"
      />,
    );

    await waitFor(() => {
      expect(screen.getByText("浏览器通知已启用")).toBeVisible();
    });
    expect(screen.getByText("此浏览器可以接收您的提醒。")).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "再次测试" }),
    ).not.toBeInTheDocument();
  });
});
