const SECOND_MS = 1_000;
const MINUTE_MS = 60 * SECOND_MS;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export type CountdownSnapshot =
  | {
      readonly state: "counting";
      readonly remainingMs: number;
      readonly display: string;
    }
  | {
      readonly state: "due";
      readonly remainingMs: 0;
      readonly display: "00:00:00";
    };

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

/** Remaining milliseconds until the scheduled UTC instant. Never negative. */
export function remainingMsUntil(
  targetMs: number,
  nowMs: number = Date.now(),
): number {
  return Math.max(0, targetMs - nowMs);
}

/**
 * Format remaining time as `HH:MM:SS`, or `Dd HH:MM:SS` when at least 24 hours remain.
 */
export function formatCountdown(remainingMs: number): string {
  const safeMs = Math.max(0, Math.floor(remainingMs));
  const days = Math.floor(safeMs / DAY_MS);
  const hours = Math.floor((safeMs % DAY_MS) / HOUR_MS);
  const minutes = Math.floor((safeMs % HOUR_MS) / MINUTE_MS);
  const seconds = Math.floor((safeMs % MINUTE_MS) / SECOND_MS);
  const clock = `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
  return days > 0 ? `${String(days)}d ${clock}` : clock;
}

export function countdownSnapshot(
  targetMs: number,
  nowMs: number = Date.now(),
): CountdownSnapshot {
  const remainingMs = remainingMsUntil(targetMs, nowMs);
  if (remainingMs === 0) {
    return { state: "due", remainingMs: 0, display: "00:00:00" };
  }
  return {
    state: "counting",
    remainingMs,
    display: formatCountdown(remainingMs),
  };
}

export function parseTargetMs(dueAt: string): number | null {
  const targetMs = Date.parse(dueAt);
  return Number.isFinite(targetMs) ? targetMs : null;
}

export function formatDueLabel(
  dueAt: string,
  locale: "en" | "zh-CN",
  timeZone?: string,
): string {
  const date = new Date(dueAt);
  if (Number.isNaN(date.getTime())) return dueAt;
  return new Intl.DateTimeFormat(locale === "zh-CN" ? "zh-CN" : "en", {
    dateStyle: "medium",
    timeStyle: "short",
    ...(timeZone === undefined ? {} : { timeZone }),
  }).format(date);
}

/** Whether a page-local Notification should fire at due (skip when Web Push owns delivery). */
export function shouldFireLocalDueNotification(
  channels: readonly ("email" | "web_push")[],
): boolean {
  return !channels.includes("web_push");
}
