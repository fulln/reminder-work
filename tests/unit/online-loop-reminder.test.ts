import { describe, expect, it } from "vitest";

import {
  clampIntervalMinutes,
  computeNextCycleDueAt,
  computeTimerPhase,
  formatCountdown,
  formatOverdue,
} from "../../src/presentation/features/online-loop-reminder/loop-timer-state";

describe("online loop reminder state", () => {
  it("clamps custom interval minutes into supported bounds", () => {
    expect(clampIntervalMinutes(15)).toBe(15);
    expect(clampIntervalMinutes(0)).toBe(1);
    expect(clampIntervalMinutes(-5)).toBe(1);
    expect(clampIntervalMinutes(999)).toBe(240);
    expect(clampIntervalMinutes(Number.NaN)).toBe(15);
  });

  it("formats countdown and overdue durations cleanly", () => {
    expect(formatCountdown(15 * 60_000)).toBe("15:00");
    expect(formatCountdown(9_100)).toBe("00:10");
    expect(formatCountdown(65 * 60_000)).toBe("01:05:00");
    expect(formatCountdown(0)).toBe("00:00");
    expect(formatOverdue(0)).toBe("+00:00");
    expect(formatOverdue(14_900)).toBe("+00:14");
    expect(formatOverdue(75_000)).toBe("+01:15");
  });

  it("transitions phases from idle -> running -> tension -> alerting", () => {
    expect(computeTimerPhase(900_000, false)).toBe("idle");
    expect(computeTimerPhase(900_000, true)).toBe("running");
    expect(computeTimerPhase(10_000, true)).toBe("tension");
    expect(computeTimerPhase(1, true)).toBe("tension");
    expect(computeTimerPhase(0, true)).toBe("alerting");
    expect(computeTimerPhase(-5_000, true)).toBe("alerting");
  });

  it("advances next cycle accurately for acknowledge vs strict cadence", () => {
    const intervalMs = 15 * 60_000;
    const dueAt = 1_000_000;
    const ackAt = dueAt + 45_000;

    expect(
      computeNextCycleDueAt({
        nowMs: ackAt,
        intervalMs,
        previousDueAtMs: dueAt,
        cadence: "acknowledge",
      }),
    ).toBe(ackAt + intervalMs);

    expect(
      computeNextCycleDueAt({
        nowMs: ackAt,
        intervalMs,
        previousDueAtMs: dueAt,
        cadence: "strict",
      }),
    ).toBe(dueAt + intervalMs);

    // If user missed multiple strict intervals, snap cleanly to the next future slot.
    expect(
      computeNextCycleDueAt({
        nowMs: dueAt + intervalMs * 2 + 5_000,
        intervalMs,
        previousDueAtMs: dueAt,
        cadence: "strict",
      }),
    ).toBe(dueAt + intervalMs * 3);
  });
});
