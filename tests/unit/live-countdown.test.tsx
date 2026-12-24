import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LiveCountdown } from "../../src/presentation/features/reminder-composer/LiveCountdown";

interface NotificationCtor {
  permission: NotificationPermission;
  requestPermission: () => Promise<NotificationPermission>;
  new (
    title: string,
    options?: NotificationOptions,
  ): {
    onclick: ((this: Notification, ev: Event) => unknown) | null;
    close: () => void;
  };
}

describe("LiveCountdown", () => {
  const originalTitle = "Reminders.work · Online Reminder";
  let notificationPermission: NotificationPermission;
  let createdNotifications: { title: string; body?: string }[];

  beforeEach(() => {
    document.title = originalTitle;
    notificationPermission = "granted";
    createdNotifications = [];
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-11T00:59:57.000Z"));

    const NotificationMock = function NotificationMock(
      this: { onclick: null; close: () => void },
      title: string,
      options?: NotificationOptions,
    ) {
      createdNotifications.push({ title, body: options?.body });
      this.onclick = null;
      this.close = vi.fn();
    } as unknown as NotificationCtor;

    Object.defineProperty(NotificationMock, "permission", {
      configurable: true,
      get: () => notificationPermission,
    });
    NotificationMock.requestPermission = () => {
      notificationPermission = "granted";
      return Promise.resolve("granted" as const);
    };

    Object.defineProperty(window, "Notification", {
      configurable: true,
      writable: true,
      value: NotificationMock,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    document.title = originalTitle;
  });

  it("ticks from the scheduled UTC timestamp and updates the document title", () => {
    render(
      <LiveCountdown
        title="Prepare launch notes"
        dueAt="2026-08-11T01:00:00.000Z"
        channels={["email"]}
        manageToken="manage-token"
        locale="en"
      />,
    );

    expect(screen.getByRole("timer")).toHaveTextContent("00:00:03");
    expect(document.title).toContain("00:00:03");
    expect(document.title).toContain("Prepare launch notes");

    act(() => {
      vi.advanceTimersByTime(1_000);
    });
    expect(screen.getByRole("timer")).toHaveTextContent("00:00:02");

    act(() => {
      vi.advanceTimersByTime(2_000);
    });
    expect(screen.getByRole("timer")).toHaveTextContent("00:00:00");
    expect(screen.getByRole("alert")).toHaveTextContent(/reminder is due/i);
    expect(document.title).toMatch(/^Due ·/);
    expect(createdNotifications).toHaveLength(1);
    expect(createdNotifications[0]?.title).toBe("Prepare launch notes");
  });

  it("recomputes on visibilitychange so background throttling cannot drift", () => {
    render(
      <LiveCountdown
        title="Prepare launch notes"
        dueAt="2026-08-11T01:00:00.000Z"
        channels={["email"]}
        manageToken="manage-token"
        locale="en"
      />,
    );

    expect(screen.getByRole("timer")).toHaveTextContent("00:00:03");
    act(() => {
      vi.setSystemTime(new Date("2026-08-11T00:59:59.000Z"));
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(screen.getByRole("timer")).toHaveTextContent("00:00:01");
  });

  it("does not fire a local notification when web push already owns delivery", () => {
    render(
      <LiveCountdown
        title="Browser reminder"
        dueAt="2026-08-11T00:59:57.000Z"
        channels={["web_push"]}
        manageToken="manage-token"
        locale="en"
      />,
    );

    expect(screen.getByRole("alert")).toBeVisible();
    expect(createdNotifications).toHaveLength(0);
    expect(screen.getByText(/already uses push delivery/i)).toBeInTheDocument();
  });

  it("offers an enable control when permission is default and fires after grant once due", async () => {
    notificationPermission = "default";

    render(
      <LiveCountdown
        title="Prepare launch notes"
        dueAt="2026-08-11T00:59:57.000Z"
        channels={["email"]}
        manageToken="manage-token"
        locale="zh-CN"
      />,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(/提醒时间已到/);
    expect(createdNotifications).toHaveLength(0);

    await act(async () => {
      await Promise.resolve();
    });

    const enableButton = screen.getByRole("button", {
      name: "开启浏览器通知",
    });
    expect(enableButton).toBeEnabled();

    await act(async () => {
      fireEvent.click(enableButton);
      await Promise.resolve();
    });
    expect(createdNotifications).toHaveLength(1);
    expect(createdNotifications[0]?.title).toBe("Prepare launch notes");
  });

  it("restores the original document title on unmount", () => {
    const view = render(
      <LiveCountdown
        title="Prepare launch notes"
        dueAt="2026-08-11T01:00:00.000Z"
        channels={["email"]}
        manageToken="manage-token"
        locale="en"
      />,
    );

    expect(document.title).not.toBe(originalTitle);
    view.unmount();
    expect(document.title).toBe(originalTitle);
  });
});
