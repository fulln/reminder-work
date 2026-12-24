import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type * as ReactRouter from "react-router";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { findCapabilityPreset } from "../../src/content/capability-presets";
import { ReminderComposer } from "../../src/presentation/features/reminder-composer/ReminderComposer";
import type { ComposerActionData } from "../../src/presentation/features/reminder-composer/reminder-composer-types";

const PUBLIC_KEY =
  "BGJzEat43kygG5G4R_C1mfaS4AIoDBYA3KLPk47UvhWrLGeRMJTdAKCVEuAQY8B00F-WChvU_jNDK8U1JQExBAI";

const SUBSCRIPTION_JSON = {
  endpoint: "https://push.example.com/send/unit-test",
  keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
};

vi.mock("react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof ReactRouter>();
  return {
    ...actual,
    useRouteLoaderData: () => ({
      lang: "en",
      vapidPublicKey: PUBLIC_KEY,
      turnstileSiteKey: "",
      useLocalTurnstileBypass: true,
      deliveryDestinations: [],
      user: null,
    }),
    useNavigation: () => ({ state: "idle" }),
  };
});

function renderComposer(actionData?: ComposerActionData) {
  const preset = findCapabilityPreset("online-reminder");
  const router = createMemoryRouter([
    {
      path: "/",
      element: (
        <ReminderComposer actionData={actionData} preset={preset} locale="en" />
      ),
    },
  ]);
  return render(<RouterProvider router={router} />);
}

describe("ReminderComposer validation banner", () => {
  beforeEach(() => {
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: {
        permission: "granted",
        requestPermission: () => Promise.resolve("granted" as const),
      },
    });
    Object.defineProperty(window, "PushManager", {
      configurable: true,
      value: true,
    });
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration: () =>
          Promise.resolve({
            pushManager: {
              getSubscription: () =>
                Promise.resolve({
                  toJSON: () => SUBSCRIPTION_JSON,
                }),
            },
          }),
        register: () =>
          Promise.resolve({
            pushManager: {
              getSubscription: () => Promise.resolve(null),
              subscribe: () =>
                Promise.resolve({
                  toJSON: () => SUBSCRIPTION_JSON,
                }),
            },
            showNotification: () => Promise.resolve(),
          }),
        ready: Promise.resolve({
          pushManager: {
            getSubscription: () => Promise.resolve(null),
            subscribe: () =>
              Promise.resolve({
                toJSON: () => SUBSCRIPTION_JSON,
              }),
          },
          showNotification: () => Promise.resolve(),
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

  it("does not show the orange summary after Edit details (editing stage)", () => {
    renderComposer({
      stage: "editing",
      values: {
        title: "Review the quarterly plan",
        localDate: "2026-12-24",
        localTime: "09:00",
        timeZone: "Asia/Shanghai",
        deliveryMode: "web_push",
        pushSubscription: JSON.stringify(SUBSCRIPTION_JSON),
        destinationIds: "[]",
      },
    });

    expect(
      screen.queryByTestId("composer-error-summary"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("Review the reminder details."),
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText("Reminder", { exact: true })).toHaveValue(
      "Review the quarterly plan",
    );
  });

  it("renders every field error inline and highlights the invalid controls", () => {
    renderComposer({
      stage: "input-error",
      fields: {
        title: ["Enter what you want to remember."],
        localDate: ["Choose a valid date."],
        localTime: ["Choose a valid time."],
        recipientEmail: ["Enter a valid email address."],
      },
      values: {
        title: "",
        localDate: "",
        localTime: "",
        timeZone: "Asia/Shanghai",
        deliveryMode: "email",
        recipientEmail: "not-an-email",
        destinationIds: "[]",
      },
    });

    expect(screen.getByTestId("composer-error-summary")).toBeVisible();
    expect(
      screen.getByText("Each highlighted field explains what to change."),
    ).toBeVisible();
    expect(screen.getByText("Enter what you want to remember.")).toBeVisible();
    expect(screen.getByText("Choose a valid date.")).toBeVisible();
    expect(screen.getByText("Choose a valid time.")).toBeVisible();
    expect(screen.getByText("Enter a valid email address.")).toBeVisible();
    expect(screen.getByLabelText("Reminder", { exact: true })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.getByLabelText("Date")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.getByLabelText("Time")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.getByLabelText("Email address")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("clears the top orange banner once browser push becomes ready", async () => {
    renderComposer({
      stage: "input-error",
      fields: {
        pushSubscription: ["Enable browser notifications on this device."],
      },
      values: {
        title: "Review the quarterly plan",
        localDate: "2026-12-25",
        localTime: "09:00",
        timeZone: "Asia/Shanghai",
        deliveryMode: "web_push",
        destinationIds: "[]",
      },
    });

    expect(screen.getByTestId("composer-error-summary")).toBeVisible();
    expect(
      screen.getByText("Enable browser notifications on this device."),
    ).toBeVisible();

    await waitFor(() => {
      expect(screen.getByText("Browser notifications enabled")).toBeVisible();
    });
    await waitFor(() => {
      expect(
        screen.queryByTestId("composer-error-summary"),
      ).not.toBeInTheDocument();
    });
    expect(
      screen.queryByText("Enable browser notifications on this device."),
    ).not.toBeInTheDocument();
  });

  it("does not swallow a fresh pushSubscription error when WebPushField was already ready", async () => {
    renderComposer({
      stage: "input-error",
      fields: {
        pushSubscription: ["Enable notifications again in this browser."],
      },
      values: {
        title: "Review the quarterly plan",
        localDate: "2026-12-25",
        localTime: "09:00",
        timeZone: "Asia/Shanghai",
        deliveryMode: "web_push",
        pushSubscription: JSON.stringify(SUBSCRIPTION_JSON),
        destinationIds: "[]",
      },
    });

    expect(screen.getByTestId("composer-error-summary")).toBeVisible();
    expect(
      screen.getByText("Enable notifications again in this browser."),
    ).toBeVisible();
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Enable notifications again" }),
      ).toBeVisible();
    });
    expect(
      screen.queryByText("Browser notifications enabled"),
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Enable notifications again" }),
    );
    await waitFor(() => {
      expect(screen.getByText("Browser notifications enabled")).toBeVisible();
    });
    await waitFor(() => {
      expect(
        screen.queryByTestId("composer-error-summary"),
      ).not.toBeInTheDocument();
    });
  });

  it("clears a title field error from the summary when the user edits the title", async () => {
    renderComposer({
      stage: "input-error",
      fields: {
        title: ["Enter what you want to remember."],
      },
      values: {
        title: "",
        localDate: "2026-12-25",
        localTime: "09:00",
        timeZone: "Asia/Shanghai",
        deliveryMode: "email",
        recipientEmail: "owner@example.com",
        destinationIds: "[]",
      },
    });

    expect(screen.getByTestId("composer-error-summary")).toBeVisible();
    const titleInput = screen.getByRole("textbox", {
      name: /^Reminder$/,
    });
    fireEvent.input(titleInput, {
      target: { value: "Ship the quarterly plan" },
    });
    await waitFor(() => {
      expect(
        screen.queryByTestId("composer-error-summary"),
      ).not.toBeInTheDocument();
    });
    expect(
      screen.queryByText("Enter what you want to remember."),
    ).not.toBeInTheDocument();
  });

  it("does not claim highlighted fields when only a form-level create error remains", () => {
    renderComposer({
      stage: "create-error",
      message: "The reminder could not be created.",
      values: {
        title: "Review the quarterly plan",
        localDate: "2026-12-25",
        localTime: "09:00",
        timeZone: "Asia/Shanghai",
        deliveryMode: "email",
        recipientEmail: "owner@example.com",
        destinationIds: "[]",
      },
    });

    expect(screen.getByTestId("composer-error-summary")).toBeVisible();
    expect(
      screen.getByText("The reminder could not be created."),
    ).toBeVisible();
    expect(
      screen.queryByText("Each highlighted field explains what to change."),
    ).not.toBeInTheDocument();
  });
});
