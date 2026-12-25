import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import type {
  CapabilityLocale,
  CapabilityPreset,
} from "../../../content/capability-presets";
import type { ComposerActionData } from "../reminder-composer/reminder-composer-types";
import { ReminderComposer } from "../reminder-composer/ReminderComposer";
import {
  acquireScreenWakeLock,
  buildAlertFaviconDataUrl,
  playAlertPulse,
  stopAlertPulse,
  unlockAudioContext,
  type WakeLockHandle,
} from "./alert-effects";
import {
  LOOP_PRESET_MINUTES,
  MAX_INTERVAL_MINUTES,
  MIN_INTERVAL_MINUTES,
  PREVIEW_DURATION_MS,
  clampIntervalMinutes,
  computeNextCycleDueAt,
  computeTimerPhase,
  formatCountdown,
  formatLoopTemplate,
  formatOverdue,
  type LoopCadence,
  type LoopStageCopy,
} from "./loop-timer-state";
import {
  AUTO_JUMP_DELAY_MS,
  DEFAULT_X_TARGET_URL,
  MOBILE_ALERT_DISPLAY_MS,
  X_QUICK_TARGETS,
  detectXFollowRuntime,
  normalizeXTargetUrl,
  pingChromeTabBridge,
  switchExistingChromeXTab,
  type BridgePingResult,
  type SwitchTabResult,
  type XFollowCopy,
  type XFollowRuntime,
} from "./x-follow-config";
import styles from "./OnlineLoopReminder.module.css";

type StageMode = "loop" | "scheduled";
type SwitchOutcome =
  "pending" | "switched" | "no-open-tab" | "no-extension" | "cancelled";

function cx(...names: readonly (string | false | undefined)[]): string {
  return names.filter((name): name is string => Boolean(name)).join(" ");
}

function subscribeRuntime(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("resize", onChange);
  };
}
const getServerRuntime = (): XFollowRuntime => "desktop-chrome";
const getClientHydrated = () => true;
const getServerHydrated = () => false;

function formatWallClock(timestampMs: number): string {
  const date = new Date(timestampMs);
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

export function OnlineLoopReminderStage({
  preset,
  locale,
  copy,
  xFollowCopy,
  actionData,
  runtimeOverride,
  onPingBridge = pingChromeTabBridge,
  onSwitchTab = switchExistingChromeXTab,
}: {
  readonly preset?: CapabilityPreset;
  readonly locale: CapabilityLocale;
  readonly copy: LoopStageCopy;
  readonly xFollowCopy?: XFollowCopy;
  readonly actionData?: ComposerActionData;
  readonly runtimeOverride?: XFollowRuntime;
  readonly onPingBridge?: () => Promise<BridgePingResult>;
  readonly onSwitchTab?: (url: string) => Promise<SwitchTabResult>;
}) {
  const isXFollow = xFollowCopy !== undefined;
  const detectedRuntime = useSyncExternalStore(
    subscribeRuntime,
    detectXFollowRuntime,
    getServerRuntime,
  );
  const isHydrated = useSyncExternalStore(
    subscribeRuntime,
    getClientHydrated,
    getServerHydrated,
  );
  const runtime = runtimeOverride ?? detectedRuntime;
  const isDesktopChromeX = isXFollow && runtime === "desktop-chrome";
  const isMobileX = isXFollow && runtime === "mobile";
  const allowScheduled = preset !== undefined;

  const [mode, setMode] = useState<StageMode>(
    allowScheduled && actionData !== undefined ? "scheduled" : "loop",
  );
  const [intervalMinutes, setIntervalMinutes] = useState(15);
  const [customInput, setCustomInput] = useState("15");
  const [label, setLabel] = useState("");
  const [items, setItems] = useState<readonly string[]>([]);
  const [repeatEnabled, setRepeatEnabled] = useState(true);
  const [cadence, setCadence] = useState<LoopCadence>("acknowledge");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [safeMotion, setSafeMotion] = useState(false);
  const [notifyEnabled, setNotifyEnabled] = useState(false);
  const [notifyDenied, setNotifyDenied] = useState(false);
  const [wakeLocked, setWakeLocked] = useState(false);
  const [completedCycles, setCompletedCycles] = useState(0);
  const [cycle, setCycle] = useState(1);
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);
  const [dueAtMs, setDueAtMs] = useState<number | null>(null);
  const [pausedRemainingMs, setPausedRemainingMs] = useState<number | null>(
    null,
  );
  const [activeDurationMs, setActiveDurationMs] = useState(15 * 60_000);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [targetUrlInput, setTargetUrlInput] = useState(DEFAULT_X_TARGET_URL);
  const [autoSwitchEnabled, setAutoSwitchEnabled] = useState(true);
  const [switchOutcome, setSwitchOutcome] = useState<SwitchOutcome>("pending");
  const [bridgeState, setBridgeState] = useState<BridgePingResult>({
    connected: false,
    xTabsCount: 0,
  });

  const labelInputRef = useRef<HTMLInputElement | null>(null);
  const targetInputRef = useRef<HTMLInputElement | null>(null);
  const killSwitchRef = useRef<HTMLButtonElement | null>(null);
  const originalTitleRef = useRef<string | null>(null);
  const originalFaviconRef = useRef<string | null>(null);

  const recheckBridge = useCallback(() => {
    if (!isDesktopChromeX) return;
    void onPingBridge().then((result) => {
      setBridgeState(result);
    });
  }, [isDesktopChromeX, onPingBridge]);

  useEffect(() => {
    const initialDomValue = labelInputRef.current?.value;
    if (initialDomValue !== undefined && initialDomValue.length > 0) {
      setLabel(initialDomValue);
    }
    const initialTarget = targetInputRef.current?.value;
    if (
      initialTarget !== undefined &&
      initialTarget.length > 0 &&
      initialTarget !== DEFAULT_X_TARGET_URL
    ) {
      setTargetUrlInput(initialTarget);
    }
    recheckBridge();
  }, [recheckBridge]);

  const remainingMs = active
    ? paused
      ? (pausedRemainingMs ?? activeDurationMs)
      : Math.max(0, (dueAtMs ?? nowMs) - nowMs)
    : intervalMinutes * 60_000;

  const overdueMs =
    active && !paused && dueAtMs !== null && nowMs >= dueAtMs
      ? nowMs - dueAtMs
      : 0;

  const phase = computeTimerPhase(
    paused ? (pausedRemainingMs ?? activeDurationMs) : (dueAtMs ?? 1) - nowMs,
    active,
  );
  const isAlerting = phase === "alerting" && !paused;
  const isTension = phase === "tension" && !paused;
  const isRunning = active && !paused && !isAlerting;

  const trimmedLabel = label.trim();
  const activeReminders = [
    ...items,
    ...(trimmedLabel.length > 0 && !items.includes(trimmedLabel)
      ? [trimmedLabel]
      : []),
  ];
  const reminderSummary =
    activeReminders.length > 0 ? activeReminders.join(" · ") : "";
  const marqueeEntries =
    activeReminders.length > 0 ? activeReminders : [copy.reminderPlaceholder];
  const displayLabel =
    reminderSummary.length > 0 ? reminderSummary : copy.defaultAlertTitle;
  const resolvedXUrl = normalizeXTargetUrl(targetUrlInput);

  const cycleLabel = copy.cyclePrefix.includes("{c}")
    ? formatLoopTemplate(copy.cyclePrefix, { c: cycle })
    : `${copy.cyclePrefix} ${String(cycle).padStart(2, "0")}`;

  const cycleMeta = repeatEnabled
    ? `${cycleLabel} · ${formatLoopTemplate(copy.everyUnit, { m: intervalMinutes })}`
    : formatLoopTemplate(copy.oneShotUnit, { m: intervalMinutes });

  const nextRingLabel = isHydrated
    ? formatLoopTemplate(copy.nextRingAt, {
        t: formatWallClock(
          active && !paused && dueAtMs !== null ? dueAtMs : nowMs + remainingMs,
        ),
      })
    : null;

  const addReminderItem = () => {
    const value = label.trim();
    if (value.length === 0) return;
    setItems((prev) => (prev.includes(value) ? prev : [...prev, value]));
    setLabel("");
    if (labelInputRef.current !== null) {
      labelInputRef.current.value = "";
    }
  };

  const selectMinutes = (mins: number) => {
    const clamped = clampIntervalMinutes(mins);
    setIntervalMinutes(clamped);
    setCustomInput(String(clamped));
    if (!active) setActiveDurationMs(clamped * 60_000);
  };

  const toggleDesktopNotify = () => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (notifyEnabled) {
      setNotifyEnabled(false);
      return;
    }
    if (Notification.permission === "granted") {
      setNotifyDenied(false);
      setNotifyEnabled(true);
      return;
    }
    if (Notification.permission === "denied") {
      setNotifyDenied(true);
      return;
    }
    void Notification.requestPermission().then((perm) => {
      setNotifyEnabled(perm === "granted");
      setNotifyDenied(perm === "denied");
    });
  };

  const startTimer = useCallback(
    (durationOverrideMs?: number) => {
      unlockAudioContext();
      const now = Date.now();
      const durationMs = durationOverrideMs ?? intervalMinutes * 60_000;
      setActiveDurationMs(durationMs);
      setDueAtMs(now + durationMs);
      setNowMs(now);
      setPausedRemainingMs(null);
      setPaused(false);
      setActive(true);
      setCycle(1);
      setSwitchOutcome("pending");
    },
    [intervalMinutes],
  );

  const togglePause = () => {
    if (!active || isAlerting) return;
    const now = Date.now();
    if (!paused) {
      setPausedRemainingMs(Math.max(0, (dueAtMs ?? now) - now));
      setPaused(true);
    } else {
      setDueAtMs(now + (pausedRemainingMs ?? intervalMinutes * 60_000));
      setNowMs(now);
      setPaused(false);
    }
  };

  const resetTimer = useCallback(() => {
    stopAlertPulse();
    setActive(false);
    setPaused(false);
    setDueAtMs(null);
    setPausedRemainingMs(null);
    setCycle(1);
    setSwitchOutcome("pending");
    setActiveDurationMs(intervalMinutes * 60_000);
  }, [intervalMinutes]);

  const acknowledgeAlert = useCallback(() => {
    stopAlertPulse();
    setSwitchOutcome("pending");
    setCompletedCycles((count) => count + 1);
    if (!repeatEnabled) {
      resetTimer();
      return;
    }
    unlockAudioContext();
    const now = Date.now();
    const intervalMs = intervalMinutes * 60_000;
    setActiveDurationMs(intervalMs);
    setDueAtMs(
      computeNextCycleDueAt({
        nowMs: now,
        intervalMs,
        previousDueAtMs: dueAtMs ?? now,
        cadence,
      }),
    );
    setNowMs(now);
    setPaused(false);
    setPausedRemainingMs(null);
    setCycle((current) => current + 1);
  }, [cadence, dueAtMs, intervalMinutes, repeatEnabled, resetTimer]);

  const triggerTabSwitch = useCallback(() => {
    void onSwitchTab(resolvedXUrl).then((result) => {
      if (result.ok) {
        setSwitchOutcome("switched");
      } else {
        setSwitchOutcome(
          result.reason === "NO_OPEN_TAB" ? "no-open-tab" : "no-extension",
        );
      }
    });
  }, [onSwitchTab, resolvedXUrl]);

  useEffect(() => {
    if (!active || paused) return;
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 200);
    return () => {
      window.clearInterval(timer);
    };
  }, [active, paused]);

  useEffect(() => {
    if (!active || paused) return;
    let released = false;
    let lock: WakeLockHandle | null = null;
    void acquireScreenWakeLock().then((handle) => {
      if (released) {
        void handle?.release();
      } else {
        lock = handle;
        setWakeLocked(handle !== null);
      }
    });
    return () => {
      released = true;
      setWakeLocked(false);
      void lock?.release();
    };
  }, [active, paused]);

  // Browser tab title scrolls active reminder items cleanly like a ticker.
  useEffect(() => {
    if (typeof document === "undefined") return;
    originalTitleRef.current ??= document.title;
    if (isAlerting) return;
    const summary = reminderSummary.length > 0 ? reminderSummary : copy.heading;
    if (!active) {
      if (reminderSummary.length > 0) {
        document.title = `${summary} — ${copy.heading}`;
      }
      return () => {
        if (originalTitleRef.current !== null) {
          document.title = originalTitleRef.current;
        }
      };
    }
    const tickerSource = `${summary}   ✦   `;
    const offset = Math.floor(nowMs / 500) % tickerSource.length;
    const scrolled =
      tickerSource.length > 18 && !safeMotion
        ? (tickerSource.slice(offset) + tickerSource.slice(0, offset)).slice(
            0,
            24,
          )
        : summary;
    document.title = `${formatCountdown(remainingMs)} · ${scrolled}`;
    return () => {
      if (originalTitleRef.current !== null) {
        document.title = originalTitleRef.current;
      }
    };
  }, [
    active,
    copy.heading,
    isAlerting,
    nowMs,
    remainingMs,
    reminderSummary,
    safeMotion,
  ]);

  const switchSecondsLeft = Math.max(
    1,
    Math.ceil(Math.max(0, AUTO_JUMP_DELAY_MS - overdueMs) / 1000),
  );
  const mobileSecondsLeft = Math.max(
    1,
    Math.ceil(Math.max(0, MOBILE_ALERT_DISPLAY_MS - overdueMs) / 1000),
  );
  const showSwitchCountdown =
    isDesktopChromeX &&
    isAlerting &&
    autoSwitchEnabled &&
    switchOutcome === "pending";
  const showMobileCountdown =
    isMobileX && isAlerting && switchOutcome === "pending";

  useEffect(() => {
    if (!showSwitchCountdown) return;
    const switchTimer = window.setTimeout(() => {
      triggerTabSwitch();
    }, AUTO_JUMP_DELAY_MS);
    return () => {
      window.clearTimeout(switchTimer);
    };
  }, [showSwitchCountdown, triggerTabSwitch]);

  useEffect(() => {
    if (!isDesktopChromeX || !isAlerting || switchOutcome !== "switched") {
      return;
    }
    let hasLeftPage =
      document.visibilityState === "hidden" || !document.hasFocus();
    const restartOnReturn = () => {
      if (hasLeftPage && document.visibilityState === "visible") {
        acknowledgeAlert();
      }
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        hasLeftPage = true;
      } else {
        restartOnReturn();
      }
    };
    const onBlur = () => {
      hasLeftPage = true;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", restartOnReturn);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", restartOnReturn);
    };
  }, [acknowledgeAlert, isAlerting, isDesktopChromeX, switchOutcome]);

  useEffect(() => {
    if (!showMobileCountdown) return;
    const mobileTimer = window.setTimeout(() => {
      acknowledgeAlert();
    }, MOBILE_ALERT_DISPLAY_MS);
    return () => {
      window.clearTimeout(mobileTimer);
    };
  }, [acknowledgeAlert, showMobileCountdown]);

  // Standard 2048 Hz quartz alarm beep while alerting; stops immediately on dismiss or tab switch.
  useEffect(() => {
    if (!isAlerting || !soundEnabled || switchOutcome === "switched") {
      stopAlertPulse();
      return;
    }
    playAlertPulse();
    const audioTimer = window.setInterval(() => {
      playAlertPulse();
    }, 1500);
    return () => {
      window.clearInterval(audioTimer);
      stopAlertPulse();
    };
  }, [isAlerting, soundEnabled, switchOutcome]);

  // Optional native desktop OS notification when alert fires.
  useEffect(() => {
    if (
      !isAlerting ||
      !notifyEnabled ||
      typeof window === "undefined" ||
      !("Notification" in window) ||
      Notification.permission !== "granted"
    ) {
      return;
    }
    const note = new Notification(copy.heading, { body: displayLabel });
    note.onclick = () => {
      window.focus();
      note.close();
    };
    return () => {
      note.close();
    };
  }, [copy.heading, displayLabel, isAlerting, notifyEnabled]);

  useEffect(() => {
    if (!isAlerting || typeof document === "undefined") return;
    originalTitleRef.current ??= document.title;
    const iconLink = document.querySelector<HTMLLinkElement>(
      'link[rel="icon"][type="image/svg+xml"], link[rel="icon"]',
    );
    if (iconLink !== null && originalFaviconRef.current === null) {
      originalFaviconRef.current = iconLink.getAttribute("href");
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    killSwitchRef.current?.focus();

    let frame = false;
    const updateChrome = () => {
      const overdueText = formatOverdue(
        Math.max(0, Date.now() - (dueAtMs ?? Date.now())),
      );
      const flash = frame && !safeMotion;
      document.title = flash
        ? formatLoopTemplate(copy.tabAlertAlt, { c: cycle })
        : formatLoopTemplate(copy.tabAlertTitle, {
            t: displayLabel,
            o: overdueText,
          });
      if (iconLink !== null) {
        iconLink.setAttribute("href", buildAlertFaviconDataUrl(flash));
      }
      frame = !frame;
    };
    updateChrome();
    const chromeTimer = window.setInterval(updateChrome, 700);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space" || event.key === "Enter") {
        event.preventDefault();
        acknowledgeAlert();
      } else if (event.key === "Escape") {
        event.preventDefault();
        resetTimer();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearInterval(chromeTimer);
      window.removeEventListener("keydown", onKeyDown);
      if (originalTitleRef.current !== null) {
        document.title = originalTitleRef.current;
      }
      if (iconLink !== null && originalFaviconRef.current !== null) {
        iconLink.setAttribute("href", originalFaviconRef.current);
      }
    };
  }, [
    acknowledgeAlert,
    copy.tabAlertAlt,
    copy.tabAlertTitle,
    cycle,
    displayLabel,
    dueAtMs,
    isAlerting,
    resetTimer,
    safeMotion,
  ]);

  const statusText = !active
    ? copy.standby
    : paused
      ? copy.paused
      : isTension
        ? copy.tension
        : copy.running;

  const optionChips = [
    {
      key: "repeat",
      pressed: repeatEnabled,
      text: repeatEnabled ? copy.repeatOn : copy.repeatOff,
      onClick: () => {
        setRepeatEnabled((v) => !v);
      },
    },
    ...(repeatEnabled
      ? [
          {
            key: "cadence",
            pressed: cadence === "strict",
            text:
              cadence === "acknowledge" ? copy.cadenceAck : copy.cadenceStrict,
            onClick: () => {
              setCadence((c) =>
                c === "acknowledge" ? "strict" : "acknowledge",
              );
            },
          },
        ]
      : []),
    ...(isDesktopChromeX
      ? [
          {
            key: "autoSwitch",
            pressed: autoSwitchEnabled,
            text: autoSwitchEnabled
              ? xFollowCopy.autoSwitchOn
              : xFollowCopy.autoSwitchOff,
            onClick: () => {
              setAutoSwitchEnabled((v) => !v);
            },
          },
        ]
      : []),
    {
      key: "sound",
      pressed: soundEnabled,
      text: soundEnabled ? copy.soundOn : copy.soundOff,
      onClick: () => {
        setSoundEnabled((v) => !v);
      },
    },
    {
      key: "notify",
      pressed: notifyEnabled,
      text: notifyDenied
        ? copy.notifyDenied
        : notifyEnabled
          ? copy.notifyOn
          : copy.notifyOff,
      onClick: toggleDesktopNotify,
    },
    {
      key: "motion",
      pressed: safeMotion,
      text: safeMotion ? copy.safeMotionOn : copy.safeMotionOff,
      onClick: () => {
        setSafeMotion((v) => !v);
      },
    },
  ];

  const renderModeTabs = () =>
    allowScheduled ? (
      <div
        className={styles.modeTabs}
        role="tablist"
        aria-label={copy.tabListLabel}
      >
        {(
          [
            ["loop", copy.tabLoop],
            ["scheduled", copy.tabScheduled],
          ] as const
        ).map(([target, text]) => {
          const selected = mode === target;
          return (
            <button
              key={target}
              type="button"
              role="tab"
              aria-selected={selected}
              className={cx(styles.modeTab, selected && styles.modeTabActive)}
              onClick={() => {
                setMode(target);
              }}
            >
              {text}
            </button>
          );
        })}
      </div>
    ) : null;

  const bannerIsError =
    switchOutcome === "no-open-tab" || switchOutcome === "no-extension";

  return (
    <div className={styles.wrapper}>
      {mode === "loop" ? (
        <div className={cx(styles.studioGrid, safeMotion && styles.safeMotion)}>
          {/* LEFT: PRECISION TIMEPIECE & LIVE SCROLLING SUBTITLE TITLE */}
          <section
            aria-labelledby="capability-title"
            className={cx(
              styles.stage,
              isRunning && styles.isRunning,
              isTension && styles.isTension,
            )}
          >
            <div className={styles.topBar}>
              <div className={styles.identity}>
                <h1 id="capability-title" className={styles.stageTitle}>
                  {copy.heading}
                </h1>
                <span className={styles.statusBadge} aria-live="polite">
                  <span className={styles.statusDot} aria-hidden="true" />
                  {statusText}
                </span>
                {completedCycles > 0 ? (
                  <span className={styles.metaPill}>
                    {formatLoopTemplate(copy.completedCount, {
                      c: completedCycles,
                    })}
                  </span>
                ) : null}
                {wakeLocked ? (
                  <span className={styles.metaPill}>{copy.wakeLockActive}</span>
                ) : null}
              </div>
              {renderModeTabs()}
            </div>

            <div
              className={styles.marqueeBand}
              aria-label={copy.marqueeAriaLabel}
              data-testid="scrolling-reminder-title"
            >
              <div className={styles.marqueeTrack}>
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    className={styles.marqueeGroup}
                    aria-hidden={dup === 1 ? "true" : undefined}
                  >
                    {marqueeEntries.map((entry, idx) => (
                      <span key={`${String(dup)}-${String(idx)}`}>
                        <span className={styles.marqueeItem}>{entry}</span>
                        <span className={styles.marqueeSep} aria-hidden="true">
                          ✦
                        </span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.centerClock}>
              <div
                className={styles.digits}
                data-testid="loop-countdown-digits"
              >
                {formatCountdown(remainingMs)}
              </div>
              <div className={styles.clockMetaRow}>
                {nextRingLabel !== null ? (
                  <span className={styles.nextRingBadge}>{nextRingLabel}</span>
                ) : null}
                <p className={styles.cycleMeta}>{cycleMeta}</p>
              </div>
            </div>

            <div className={styles.actionRow}>
              {!active ? (
                <button
                  type="button"
                  className={styles.startBtn}
                  onClick={() => {
                    startTimer();
                  }}
                >
                  {formatLoopTemplate(
                    repeatEnabled ? copy.startLoop : copy.startOnce,
                    { m: intervalMinutes },
                  )}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className={styles.startBtn}
                    onClick={togglePause}
                  >
                    {paused ? copy.resume : copy.pause}
                  </button>
                  <button
                    type="button"
                    className={styles.secondaryBtn}
                    onClick={resetTimer}
                  >
                    {copy.reset}
                  </button>
                </>
              )}
              <button
                type="button"
                className={styles.previewBtn}
                onClick={() => {
                  startTimer(PREVIEW_DURATION_MS);
                }}
              >
                {isMobileX ? xFollowCopy.previewMobile : copy.preview5s}
              </button>
            </div>

            <div
              className={cx(
                styles.audioNotice,
                !soundEnabled && styles.audioMuted,
              )}
              data-testid="audio-alert-notice"
            >
              <span className={styles.audioNoticeText}>
                <span aria-hidden="true">{soundEnabled ? "🔊" : "🔇"}</span>
                <span>
                  {soundEnabled ? copy.audioNoticeOn : copy.audioNoticeOff}
                </span>
              </span>
              {soundEnabled ? (
                <button
                  type="button"
                  className={styles.testSoundBtn}
                  onClick={() => {
                    unlockAudioContext();
                    playAlertPulse(2);
                  }}
                >
                  {copy.testSound}
                </button>
              ) : null}
            </div>
          </section>

          {/* RIGHT: CLEAN CONFIGURATION INSPECTOR */}
          <aside
            className={cx(
              styles.inspector,
              isRunning && styles.isRunningInspector,
            )}
          >
            <div className={styles.sectionBlock}>
              <label
                htmlFor="online-loop-label"
                className={styles.sectionLabel}
              >
                {copy.reminderLabel}
              </label>
              <div className={styles.inputRow}>
                <input
                  ref={labelInputRef}
                  id="online-loop-label"
                  type="text"
                  maxLength={120}
                  defaultValue={label}
                  onChange={(event) => {
                    setLabel(event.target.value);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addReminderItem();
                    }
                  }}
                  placeholder={copy.reminderPlaceholder}
                  className={styles.labelInput}
                />
                <button
                  type="button"
                  className={styles.addItemBtn}
                  onClick={addReminderItem}
                >
                  {copy.addItem}
                </button>
              </div>
              {items.length > 0 ? (
                <ul className={styles.itemList}>
                  {items.map((item) => (
                    <li key={item} className={styles.itemChip}>
                      <span className={styles.itemChipText}>{item}</span>
                      <button
                        type="button"
                        className={styles.itemRemoveBtn}
                        aria-label={`${copy.removeItem} ${item}`}
                        onClick={() => {
                          setItems((prev) => prev.filter((x) => x !== item));
                        }}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className={cx(styles.sectionBlock, styles.sectionDivider)}>
              <span className={styles.sectionLabel}>
                {copy.intervalHeading}
              </span>
              <div className={styles.intervalGrid}>
                <div className={styles.segmentedRail}>
                  {LOOP_PRESET_MINUTES.map((minutes) => (
                    <button
                      key={minutes}
                      type="button"
                      className={cx(
                        styles.presetBtn,
                        intervalMinutes === minutes && styles.presetBtnActive,
                      )}
                      aria-pressed={intervalMinutes === minutes}
                      onClick={() => {
                        selectMinutes(minutes);
                      }}
                    >
                      {minutes}m
                    </button>
                  ))}
                </div>
                <label className={styles.customWrap}>
                  <input
                    type="number"
                    min={MIN_INTERVAL_MINUTES}
                    max={MAX_INTERVAL_MINUTES}
                    value={customInput}
                    aria-label={copy.customLabel}
                    className={styles.customInput}
                    onChange={(event) => {
                      setCustomInput(event.target.value);
                      const parsed = Number(event.target.value);
                      if (Number.isFinite(parsed) && parsed >= 1) {
                        const clamped = clampIntervalMinutes(parsed);
                        setIntervalMinutes(clamped);
                        if (!active) setActiveDurationMs(clamped * 60_000);
                      }
                    }}
                  />
                  <span>{copy.customUnit}</span>
                </label>
              </div>
            </div>

            {isDesktopChromeX ? (
              <div className={cx(styles.sectionBlock, styles.sectionDivider)}>
                <label
                  htmlFor="x-follow-target-url"
                  className={styles.sectionLabel}
                >
                  {xFollowCopy.targetLabel}
                </label>
                <input
                  ref={targetInputRef}
                  id="x-follow-target-url"
                  type="text"
                  defaultValue={targetUrlInput}
                  onChange={(event) => {
                    setTargetUrlInput(event.target.value);
                  }}
                  placeholder={xFollowCopy.targetPlaceholder}
                  className={styles.labelInput}
                />
                <div className={styles.targetQuickRow}>
                  {X_QUICK_TARGETS.map((item) => {
                    const text =
                      item.id === "home"
                        ? xFollowCopy.quickHome
                        : item.id === "notifications"
                          ? xFollowCopy.quickNotifications
                          : xFollowCopy.quickLists;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={cx(
                          styles.quickLinkBtn,
                          resolvedXUrl === item.url &&
                            styles.quickLinkBtnActive,
                        )}
                        onClick={() => {
                          setTargetUrlInput(item.url);
                          if (targetInputRef.current !== null) {
                            targetInputRef.current.value = item.url;
                          }
                        }}
                      >
                        {text}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className={cx(styles.sectionBlock, styles.sectionDivider)}>
              <span className={styles.sectionLabel}>{copy.prefsHeading}</span>
              <div className={styles.optionsGrid}>
                {optionChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    aria-pressed={chip.pressed}
                    className={cx(
                      styles.toggleChip,
                      chip.pressed && styles.toggleChipOn,
                    )}
                    onClick={chip.onClick}
                  >
                    <span className={styles.chipDot} aria-hidden="true" />
                    <span>{chip.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {isXFollow ? (
              <div
                className={cx(
                  styles.bridgeStatus,
                  (isMobileX || (isDesktopChromeX && bridgeState.connected)) &&
                    styles.bridgeConnected,
                )}
                data-testid="x-bridge-status"
              >
                <span>
                  {isMobileX
                    ? xFollowCopy.mobileNotice
                    : !isDesktopChromeX
                      ? xFollowCopy.desktopOtherNotice
                      : bridgeState.connected
                        ? xFollowCopy.bridgeConnected.replaceAll(
                            "{n}",
                            String(bridgeState.xTabsCount),
                          )
                        : xFollowCopy.bridgeDisconnected}
                </span>
                {isDesktopChromeX && !bridgeState.connected ? (
                  <>
                    <a
                      href="/reminders-work-ai-helper-chrome.zip"
                      className={styles.bridgeLink}
                    >
                      {xFollowCopy.bridgeInstallLink}
                    </a>
                    <button
                      type="button"
                      className={styles.quickLinkBtn}
                      onClick={recheckBridge}
                    >
                      {xFollowCopy.bridgeRecheck}
                    </button>
                  </>
                ) : null}
              </div>
            ) : null}

            <p className={styles.inspectorFoot}>
              <span>{copy.standbyShortcuts}</span>
            </p>
          </aside>
        </div>
      ) : allowScheduled ? (
        <section
          aria-labelledby="capability-title"
          className={styles.scheduledWrap}
          id="reminder-composer"
        >
          <div className={styles.scheduledHead}>
            <h1 id="capability-title" className={styles.scheduledTitle}>
              {copy.scheduledHeading}
            </h1>
            {renderModeTabs()}
          </div>
          <div className="instrument">
            <div className="instrument-head">
              <span>{copy.newReminder}</span>
              <span className="status-dot">
                {actionData?.stage === "review"
                  ? copy.reviewStatus
                  : copy.draftStatus}
              </span>
            </div>
            <div className="composer-slot">
              <ReminderComposer
                actionData={actionData}
                preset={preset}
                locale={locale}
              />
            </div>
          </div>
        </section>
      ) : null}

      {isAlerting ? (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="takeover-alert-title"
          data-testid="extreme-alert-takeover"
          className={cx(styles.takeover, safeMotion && styles.safeMotion)}
        >
          <div className={styles.tickerBar} aria-hidden="true">
            <div className={styles.tickerTrack}>
              {[0, 1, 2].map((index) => (
                <span key={index}>
                  <span>{copy.tickerPrimary}</span>
                  <span className={styles.tickerDanger}>
                    {copy.tickerDanger}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className={styles.takeoverHero}>
            <span className={styles.takeoverEyebrow}>
              {formatLoopTemplate(
                repeatEnabled
                  ? copy.takeoverEyebrowLoop
                  : copy.takeoverEyebrowOnce,
                { c: cycle, m: intervalMinutes },
              )}
            </span>
            <h2
              id="takeover-alert-title"
              className={cx(styles.takeoverTitle, styles.takeoverPulse)}
            >
              {displayLabel}
            </h2>
            <div className={styles.overdueRow}>
              <span className={styles.overdueBadge}>
                {formatOverdue(overdueMs)} {copy.overdueSuffix}
              </span>
              {repeatEnabled ? (
                <span className={styles.cycleTag}>{cycleLabel}</span>
              ) : null}
            </div>

            {isXFollow &&
            (showSwitchCountdown ||
              showMobileCountdown ||
              switchOutcome === "switched" ||
              bannerIsError) ? (
              <div
                className={cx(
                  styles.jumpBanner,
                  bannerIsError && styles.jumpBannerBlocked,
                )}
                data-testid={
                  showMobileCountdown
                    ? "x-mobile-restart-banner"
                    : showSwitchCountdown
                      ? "x-auto-switch-banner"
                      : bannerIsError
                        ? "x-switch-error-banner"
                        : "x-switched-banner"
                }
              >
                <span>
                  {showMobileCountdown
                    ? xFollowCopy.mobileAutoRestartCountdown.replaceAll(
                        "{s}",
                        String(mobileSecondsLeft),
                      )
                    : showSwitchCountdown
                      ? xFollowCopy.switchingCountdown.replaceAll(
                          "{s}",
                          String(switchSecondsLeft),
                        )
                      : switchOutcome === "switched"
                        ? xFollowCopy.switchedNotice
                        : switchOutcome === "no-open-tab"
                          ? xFollowCopy.noOpenTabNotice
                          : xFollowCopy.noExtensionNotice}
                </span>
                {showSwitchCountdown || showMobileCountdown ? (
                  <button
                    type="button"
                    className={styles.cancelJumpBtn}
                    onClick={() => {
                      if (showSwitchCountdown) setAutoSwitchEnabled(false);
                      setSwitchOutcome("cancelled");
                    }}
                  >
                    {showMobileCountdown
                      ? xFollowCopy.holdMobileAlert
                      : xFollowCopy.cancelAutoSwitch}
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className={styles.takeoverFooter}>
            <div className={styles.takeoverActions}>
              <button
                ref={killSwitchRef}
                type="button"
                className={styles.killSwitch}
                onClick={acknowledgeAlert}
              >
                {repeatEnabled
                  ? formatLoopTemplate(copy.acknowledgeNext, { c: cycle + 1 })
                  : copy.acknowledgeOnce}
              </button>
              {isDesktopChromeX ? (
                <button
                  type="button"
                  className={styles.switchNowBtn}
                  onClick={triggerTabSwitch}
                >
                  {xFollowCopy.switchNow}
                </button>
              ) : null}
              {repeatEnabled ? (
                <button
                  type="button"
                  className={styles.stopLoopBtn}
                  onClick={resetTimer}
                >
                  {copy.stopLoop}
                </button>
              ) : null}
            </div>
            <p className={styles.shortcutHint}>{copy.shortcutHint}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
