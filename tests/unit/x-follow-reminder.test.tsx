import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { getXFollowStageCopy } from "../../src/presentation/features/online-loop-reminder/loop-copy.server";
import { OnlineLoopReminderStage } from "../../src/presentation/features/online-loop-reminder/OnlineLoopReminderStage";
import {
  DEFAULT_X_TARGET_URL,
  detectXFollowRuntime,
  normalizeXTargetUrl,
} from "../../src/presentation/features/online-loop-reminder/x-follow-config";

describe("normalizeXTargetUrl & detectXFollowRuntime", () => {
  it("normalizes @handles and x.com / twitter.com URLs while blocking non-X hosts", () => {
    expect(normalizeXTargetUrl("")).toBe(DEFAULT_X_TARGET_URL);
    expect(normalizeXTargetUrl("@openai")).toBe("https://x.com/openai");
    expect(normalizeXTargetUrl("x.com/notifications")).toBe(
      "https://x.com/notifications",
    );
    expect(normalizeXTargetUrl("https://twitter.com/jack")).toBe(
      "https://twitter.com/jack",
    );
    expect(normalizeXTargetUrl("javascript:alert(1)")).toBe(
      DEFAULT_X_TARGET_URL,
    );
    expect(normalizeXTargetUrl("https://evil.example/phish")).toBe(
      DEFAULT_X_TARGET_URL,
    );
  });

  it("distinguishes desktop Chrome, mobile devices, and non-Chrome desktop browsers", () => {
    expect(
      detectXFollowRuntime(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        false,
      ),
    ).toBe("desktop-chrome");
    expect(
      detectXFollowRuntime(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
        true,
      ),
    ).toBe("mobile");
    expect(
      detectXFollowRuntime(
        "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
        true,
      ),
    ).toBe("mobile");
    expect(
      detectXFollowRuntime(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
        false,
      ),
    ).toBe("desktop-other");
  });
});

describe("X follow reminder desktop Chrome & mobile workflows", () => {
  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(document, "visibilityState", {
      configurable: true,
      value: "visible",
    });
  });

  it("switches to an open Chrome X tab after 2s and restarts loop when returning to reminders tab", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-25T07:00:00.000Z"));
    const onPingBridge = vi.fn(() =>
      Promise.resolve({ connected: true, xTabsCount: 2 }),
    );
    const onSwitchTab = vi.fn(() => Promise.resolve({ ok: true as const }));
    const { loopCopy, xFollowCopy } = getXFollowStageCopy("zh-CN");

    render(
      <OnlineLoopReminderStage
        locale="zh-CN"
        copy={loopCopy}
        xFollowCopy={xFollowCopy}
        runtimeOverride="desktop-chrome"
        onPingBridge={onPingBridge}
        onSwitchTab={onSwitchTab}
      />,
    );

    await act(async () => {
      await Promise.resolve();
    });
    expect(screen.getByTestId("x-bridge-status")).toHaveTextContent(
      "已检测到 2 个打开的 X 标签页",
    );

    fireEvent.change(screen.getByLabelText("优先匹配的已打开 X 页面或 @账号"), {
      target: { value: "@openai" },
    });
    fireEvent.click(screen.getByRole("button", { name: /5 秒预览/ }));

    act(() => {
      vi.advanceTimersByTime(5_200);
    });
    expect(screen.getByTestId("x-auto-switch-banner")).toHaveTextContent(
      "2 秒后切换至 Chrome 已打开的 X 标签页…",
    );

    await act(async () => {
      vi.advanceTimersByTime(2_100);
      await Promise.resolve();
    });

    expect(onSwitchTab).toHaveBeenCalledTimes(1);
    expect(onSwitchTab).toHaveBeenCalledWith("https://x.com/openai");
    expect(screen.getByTestId("x-switched-banner")).toBeInTheDocument();

    // Simulate Chrome switching away to X tab, then user switching back to reminders page.
    act(() => {
      Object.defineProperty(document, "visibilityState", {
        configurable: true,
        value: "hidden",
      });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    expect(screen.getByTestId("extreme-alert-takeover")).toBeInTheDocument();

    act(() => {
      Object.defineProperty(document, "visibilityState", {
        configurable: true,
        value: "visible",
      });
      document.dispatchEvent(new Event("visibilitychange"));
    });

    expect(
      screen.queryByTestId("extreme-alert-takeover"),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/第 02 轮 · 每 15 分钟循环/)).toBeInTheDocument();
    expect(screen.getByTestId("loop-countdown-digits")).toHaveTextContent(
      "15:00",
    );
  });

  it("reports clearly when Chrome has no open X tab", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-25T07:00:00.000Z"));
    const onPingBridge = vi.fn(() =>
      Promise.resolve({ connected: true, xTabsCount: 0 }),
    );
    const onSwitchTab = vi.fn(() =>
      Promise.resolve({ ok: false as const, reason: "NO_OPEN_TAB" as const }),
    );
    const { loopCopy, xFollowCopy } = getXFollowStageCopy("zh-CN");

    render(
      <OnlineLoopReminderStage
        locale="zh-CN"
        copy={loopCopy}
        xFollowCopy={xFollowCopy}
        runtimeOverride="desktop-chrome"
        onPingBridge={onPingBridge}
        onSwitchTab={onSwitchTab}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: /5 秒预览/ }));
    act(() => {
      vi.advanceTimersByTime(5_200);
    });
    await act(async () => {
      vi.advanceTimersByTime(2_100);
      await Promise.resolve();
    });

    expect(screen.getByTestId("x-switch-error-banner")).toHaveTextContent(
      "没有已打开的 x.com 标签页",
    );
  });

  it("cancels the 2-second tab switch when user clicks cancel", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-25T07:00:00.000Z"));
    const onPingBridge = vi.fn(() =>
      Promise.resolve({ connected: true, xTabsCount: 1 }),
    );
    const onSwitchTab = vi.fn(() => Promise.resolve({ ok: true as const }));
    const { loopCopy, xFollowCopy } = getXFollowStageCopy("en");

    render(
      <OnlineLoopReminderStage
        locale="en"
        copy={loopCopy}
        xFollowCopy={xFollowCopy}
        runtimeOverride="desktop-chrome"
        onPingBridge={onPingBridge}
        onSwitchTab={onSwitchTab}
      />,
    );

    await act(async () => {
      await Promise.resolve();
    });

    fireEvent.click(screen.getByRole("button", { name: /Preview 5s/ }));
    act(() => {
      vi.advanceTimersByTime(5_200);
    });

    fireEvent.click(screen.getByRole("button", { name: "CANCEL SWITCH" }));
    act(() => {
      vi.advanceTimersByTime(3_000);
    });

    expect(onSwitchTab).not.toHaveBeenCalled();
  });

  it("on mobile shows the fullscreen alert for 5s then automatically restarts the next loop without Chrome bridge", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-25T07:00:00.000Z"));
    const onPingBridge = vi.fn(() =>
      Promise.resolve({ connected: false, xTabsCount: 0 }),
    );
    const onSwitchTab = vi.fn(() => Promise.resolve({ ok: true as const }));
    const { loopCopy, xFollowCopy } = getXFollowStageCopy("zh-CN");

    render(
      <OnlineLoopReminderStage
        locale="zh-CN"
        copy={loopCopy}
        xFollowCopy={xFollowCopy}
        runtimeOverride="mobile"
        onPingBridge={onPingBridge}
        onSwitchTab={onSwitchTab}
      />,
    );

    expect(onPingBridge).not.toHaveBeenCalled();
    expect(screen.getByTestId("x-bridge-status")).toHaveTextContent(
      "移动端模式：到点全屏高对比展示 5 秒后",
    );
    expect(
      screen.queryByLabelText("优先匹配的已打开 X 页面或 @账号"),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /5 秒预览/ }));
    act(() => {
      vi.advanceTimersByTime(5_200);
    });

    expect(screen.getByTestId("extreme-alert-takeover")).toBeInTheDocument();
    expect(screen.getByTestId("x-mobile-restart-banner")).toHaveTextContent(
      "移动端高能提示",
    );

    act(() => {
      vi.advanceTimersByTime(5_100);
    });

    expect(onSwitchTab).not.toHaveBeenCalled();
    expect(
      screen.queryByTestId("extreme-alert-takeover"),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/第 02 轮 · 每 15 分钟循环/)).toBeInTheDocument();
    expect(screen.getByTestId("loop-countdown-digits")).toHaveTextContent(
      "15:00",
    );
  });
});
