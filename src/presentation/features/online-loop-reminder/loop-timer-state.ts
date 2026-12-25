export const LOOP_PRESET_MINUTES = [5, 15, 25, 45] as const;

export const PRE_ALERT_TENSION_MS = 10_000;
export const PREVIEW_DURATION_MS = 5_000;
export const MIN_INTERVAL_MINUTES = 1;
export const MAX_INTERVAL_MINUTES = 240;

export type LoopCadence = "acknowledge" | "strict";
export type TimerPhase = "idle" | "running" | "tension" | "alerting";

export interface LoopStageCopy {
  readonly heading: string;
  readonly scheduledHeading: string;
  readonly tabListLabel: string;
  readonly tabLoop: string;
  readonly tabScheduled: string;
  readonly reminderLabel: string;
  readonly reminderPlaceholder: string;
  readonly defaultAlertTitle: string;
  readonly standby: string;
  readonly paused: string;
  readonly tension: string;
  readonly running: string;
  readonly cyclePrefix: string;
  readonly everyUnit: string;
  readonly oneShotUnit: string;
  readonly customLabel: string;
  readonly customUnit: string;
  readonly repeatOn: string;
  readonly repeatOff: string;
  readonly cadenceAck: string;
  readonly cadenceStrict: string;
  readonly soundOn: string;
  readonly soundOff: string;
  readonly safeMotionOn: string;
  readonly safeMotionOff: string;
  readonly startLoop: string;
  readonly startOnce: string;
  readonly pause: string;
  readonly resume: string;
  readonly reset: string;
  readonly preview5s: string;
  readonly tickerPrimary: string;
  readonly tickerDanger: string;
  readonly takeoverEyebrowLoop: string;
  readonly takeoverEyebrowOnce: string;
  readonly overdueSuffix: string;
  readonly acknowledgeNext: string;
  readonly acknowledgeOnce: string;
  readonly stopLoop: string;
  readonly shortcutHint: string;
  readonly tabAlertTitle: string;
  readonly tabAlertAlt: string;
  readonly newReminder: string;
  readonly reviewStatus: string;
  readonly draftStatus: string;
  readonly addItem: string;
  readonly removeItem: string;
  readonly intervalHeading: string;
  readonly prefsHeading: string;
  readonly audioNoticeOn: string;
  readonly audioNoticeOff: string;
  readonly testSound: string;
  readonly nextRingAt: string;
  readonly completedCount: string;
  readonly notifyOff: string;
  readonly notifyOn: string;
  readonly notifyDenied: string;
  readonly wakeLockActive: string;
  readonly standbyShortcuts: string;
  readonly marqueeAriaLabel: string;
}

export function formatLoopTemplate(
  template: string,
  vars: {
    readonly c?: number;
    readonly m?: number;
    readonly t?: string;
    readonly o?: string;
  },
): string {
  return template
    .replaceAll(
      "{c}",
      vars.c === undefined ? "" : String(vars.c).padStart(2, "0"),
    )
    .replaceAll("{m}", vars.m === undefined ? "" : String(vars.m))
    .replaceAll("{t}", vars.t ?? "")
    .replaceAll("{o}", vars.o ?? "");
}

export function clampIntervalMinutes(value: number): number {
  if (!Number.isFinite(value)) return 15;
  const rounded = Math.round(value);
  return Math.min(
    MAX_INTERVAL_MINUTES,
    Math.max(MIN_INTERVAL_MINUTES, rounded),
  );
}

export function formatCountdown(remainingMs: number): string {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  if (hours > 0) {
    return `${String(hours).padStart(2, "0")}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

export function formatOverdue(overdueMs: number): string {
  const totalSeconds = Math.max(0, Math.floor(overdueMs / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `+${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function computeTimerPhase(
  remainingMs: number,
  active: boolean,
): TimerPhase {
  if (!active) return "idle";
  if (remainingMs <= 0) return "alerting";
  if (remainingMs <= PRE_ALERT_TENSION_MS) return "tension";
  return "running";
}

export function computeNextCycleDueAt(params: {
  readonly nowMs: number;
  readonly intervalMs: number;
  readonly previousDueAtMs: number;
  readonly cadence: LoopCadence;
}): number {
  const { nowMs, intervalMs, previousDueAtMs, cadence } = params;
  if (cadence === "acknowledge" || intervalMs <= 0) {
    return nowMs + intervalMs;
  }
  if (previousDueAtMs > nowMs) {
    return previousDueAtMs;
  }
  const elapsed = nowMs - previousDueAtMs;
  const steps = Math.floor(elapsed / intervalMs) + 1;
  return previousDueAtMs + steps * intervalMs;
}
