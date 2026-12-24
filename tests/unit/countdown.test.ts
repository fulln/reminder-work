import { describe, expect, it } from "vitest";

import {
  countdownSnapshot,
  formatCountdown,
  parseTargetMs,
  remainingMsUntil,
  shouldFireLocalDueNotification,
} from "../../src/presentation/features/reminder-composer/countdown";

describe("remainingMsUntil", () => {
  it("computes target minus now and never goes negative", () => {
    expect(remainingMsUntil(1_000, 250)).toBe(750);
    expect(remainingMsUntil(1_000, 1_000)).toBe(0);
    expect(remainingMsUntil(1_000, 1_500)).toBe(0);
  });
});

describe("formatCountdown", () => {
  it("formats under 24 hours as HH:MM:SS", () => {
    expect(formatCountdown(0)).toBe("00:00:00");
    expect(formatCountdown(1_000)).toBe("00:00:01");
    expect(formatCountdown(61_000)).toBe("00:01:01");
    expect(formatCountdown(3_661_000)).toBe("01:01:01");
    expect(formatCountdown(23 * 3_600_000 + 59 * 60_000 + 59_000)).toBe(
      "23:59:59",
    );
  });

  it("formats multi-day remaining time as Dd HH:MM:SS", () => {
    expect(formatCountdown(24 * 3_600_000)).toBe("1d 00:00:00");
    expect(
      formatCountdown(2 * 24 * 3_600_000 + 3 * 3_600_000 + 4 * 60_000 + 5_000),
    ).toBe("2d 03:04:05");
  });
});

describe("countdownSnapshot", () => {
  it("reports counting while time remains and due at or past the target", () => {
    expect(countdownSnapshot(5_000, 1_000)).toEqual({
      state: "counting",
      remainingMs: 4_000,
      display: "00:00:04",
    });
    expect(countdownSnapshot(5_000, 5_000)).toEqual({
      state: "due",
      remainingMs: 0,
      display: "00:00:00",
    });
    expect(countdownSnapshot(5_000, 9_000).state).toBe("due");
  });
});

describe("parseTargetMs", () => {
  it("parses ISO UTC timestamps and rejects invalid values", () => {
    expect(parseTargetMs("2026-08-11T01:00:00.000Z")).toBe(
      Date.parse("2026-08-11T01:00:00.000Z"),
    );
    expect(parseTargetMs("not-a-date")).toBeNull();
  });
});

describe("shouldFireLocalDueNotification", () => {
  it("skips local alerts when web push already owns browser delivery", () => {
    expect(shouldFireLocalDueNotification(["email"])).toBe(true);
    expect(shouldFireLocalDueNotification(["web_push"])).toBe(false);
    expect(shouldFireLocalDueNotification(["email", "web_push"])).toBe(false);
  });
});
