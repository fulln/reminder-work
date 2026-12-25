import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { capabilityPresets } from "../../src/content/capability-presets";
import { getOnlineLoopCopy } from "../../src/presentation/features/online-loop-reminder/loop-copy.server";
import { OnlineLoopReminderStage } from "../../src/presentation/features/online-loop-reminder/OnlineLoopReminderStage";

const onlinePreset = capabilityPresets.find((preset) => preset.id === "online");
if (onlinePreset === undefined) {
  throw new Error("Expected online capability preset");
}

describe("OnlineLoopReminderStage", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("defaults to a 15-minute recurring loop and triggers the fullscreen takeover after preview", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-25T07:00:00.000Z"));

    render(
      <OnlineLoopReminderStage
        preset={onlinePreset}
        locale="zh-CN"
        copy={getOnlineLoopCopy("zh-CN")}
      />,
    );

    expect(screen.getByTestId("loop-countdown-digits")).toHaveTextContent(
      "15:00",
    );
    expect(screen.getByText(/第 01 轮 · 每 15 分钟循环/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("提醒事项"), {
      target: { value: "起身喝水并远眺" },
    });
    fireEvent.click(screen.getByRole("button", { name: /5 秒预览究极反差/ }));

    act(() => {
      vi.advanceTimersByTime(5_200);
    });

    const takeover = screen.getByTestId("extreme-alert-takeover");
    expect(takeover).toBeInTheDocument();
    expect(takeover).toHaveTextContent("起身喝水并远眺");
    expect(takeover).toHaveTextContent("已超时");

    fireEvent.click(
      screen.getByRole("button", { name: /拍停 · 开启第 02 轮/ }),
    );
    expect(
      screen.queryByTestId("extreme-alert-takeover"),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/第 02 轮 · 每 15 分钟循环/)).toBeInTheDocument();
    expect(screen.getByTestId("loop-countdown-digits")).toHaveTextContent(
      "15:00",
    );
  });

  it("supports preset switching and Space key acknowledgement", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-25T07:00:00.000Z"));

    render(
      <OnlineLoopReminderStage
        preset={onlinePreset}
        locale="en"
        copy={getOnlineLoopCopy("en")}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "25m" }));
    expect(screen.getByTestId("loop-countdown-digits")).toHaveTextContent(
      "25:00",
    );

    fireEvent.click(
      screen.getByRole("button", { name: /Preview 5s Contrast/ }),
    );
    act(() => {
      vi.advanceTimersByTime(5_200);
    });
    expect(screen.getByTestId("extreme-alert-takeover")).toBeInTheDocument();

    fireEvent.keyDown(window, { code: "Space", key: " " });
    expect(
      screen.queryByTestId("extreme-alert-takeover"),
    ).not.toBeInTheDocument();
    expect(screen.getByText(/CYCLE 02 · EVERY 25 MIN/)).toBeInTheDocument();
  });

  it("displays all queued reminders in the scrolling subtitle marquee and shows audible alert notice", () => {
    render(
      <OnlineLoopReminderStage
        preset={onlinePreset}
        locale="zh-CN"
        copy={getOnlineLoopCopy("zh-CN")}
      />,
    );

    expect(screen.getByTestId("audio-alert-notice")).toHaveTextContent(
      "声音提示：到点将播放 2048 Hz 经典电子闹钟告警音",
    );

    const input = screen.getByLabelText("提醒事项");
    fireEvent.change(input, { target: { value: "起身喝水" } });
    fireEvent.click(screen.getByRole("button", { name: "+ 加入字幕" }));
    fireEvent.change(input, { target: { value: "回复 X 互动" } });
    fireEvent.click(screen.getByRole("button", { name: "+ 加入字幕" }));

    const marquee = screen.getByTestId("scrolling-reminder-title");
    expect(marquee).toHaveTextContent("起身喝水");
    expect(marquee).toHaveTextContent("回复 X 互动");
  });
});
