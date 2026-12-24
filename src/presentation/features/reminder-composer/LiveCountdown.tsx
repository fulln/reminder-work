import { useEffect, useRef, useState } from "react";

import type { AppLocale } from "../../i18n";
import styles from "./ReminderComposer.module.css";
import {
  countdownSnapshot,
  formatDueLabel,
  parseTargetMs,
  shouldFireLocalDueNotification,
  type CountdownSnapshot,
} from "./countdown";

type NotificationPermissionState =
  NotificationPermission | "unsupported" | "checking";

function readPermission(): NotificationPermissionState {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  return Notification.permission;
}

function titleForCountdown(
  snapshot: CountdownSnapshot,
  reminderTitle: string,
  baseTitle: string,
  isZh: boolean,
): string {
  if (snapshot.state === "due") {
    return isZh
      ? `到期 · ${reminderTitle} · ${baseTitle}`
      : `Due · ${reminderTitle} · ${baseTitle}`;
  }
  return `${snapshot.display} · ${reminderTitle} · ${baseTitle}`;
}

function fireLocalNotification(options: {
  readonly title: string;
  readonly body: string;
  readonly tag: string;
  readonly managePath?: string;
}): void {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return;
  }
  try {
    const notification = new Notification(options.title, {
      body: options.body,
      tag: options.tag,
      icon: "/icons/icon-192.png",
      ...(options.managePath === undefined
        ? {}
        : { data: { url: options.managePath } }),
    });
    notification.onclick = () => {
      window.focus();
      notification.close();
    };
  } catch {
    // Permission races or unsupported constructors should not break the due UI.
  }
}

export function LiveCountdown({
  title,
  dueAt,
  channels,
  manageToken,
  locale,
}: {
  readonly title: string;
  readonly dueAt: string;
  readonly channels: readonly ("email" | "web_push")[];
  readonly manageToken?: string;
  readonly locale: AppLocale;
}) {
  const isZh = locale === "zh-CN";
  const targetMs = parseTargetMs(dueAt);
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() =>
    targetMs === null
      ? { state: "due", remainingMs: 0, display: "00:00:00" }
      : countdownSnapshot(targetMs),
  );
  const [permission, setPermission] =
    useState<NotificationPermissionState>("checking");
  const [permissionBusy, setPermissionBusy] = useState(false);
  const notifiedRef = useRef(false);
  const baseTitleRef = useRef(
    typeof document === "undefined" ? "Reminders.work" : document.title,
  );
  const allowLocalNotification = shouldFireLocalDueNotification(channels);
  const dueLabel = formatDueLabel(dueAt, locale);
  const notificationTag =
    manageToken === undefined
      ? "reminders-work-live-due-page"
      : `reminders-work-live-due-${manageToken}`;
  const managePath =
    manageToken === undefined ? undefined : `/manage/${manageToken}`;

  useEffect(() => {
    queueMicrotask(() => {
      setPermission(readPermission());
    });
  }, []);

  useEffect(() => {
    if (targetMs === null) return;

    const tick = () => {
      setSnapshot(countdownSnapshot(targetMs, Date.now()));
    };

    tick();
    const intervalId = window.setInterval(tick, 1_000);
    const onVisibility = () => {
      if (document.visibilityState === "visible") tick();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [targetMs]);

  useEffect(() => {
    const baseTitle = baseTitleRef.current;
    document.title = titleForCountdown(snapshot, title, baseTitle, isZh);
    return () => {
      document.title = baseTitle;
    };
  }, [isZh, snapshot, title]);

  useEffect(() => {
    if (
      snapshot.state !== "due" ||
      notifiedRef.current ||
      !allowLocalNotification ||
      !("Notification" in window) ||
      Notification.permission !== "granted"
    ) {
      return;
    }
    notifiedRef.current = true;
    fireLocalNotification({
      title,
      body: isZh ? `预定时间：${dueLabel}` : `Scheduled for ${dueLabel}`,
      tag: notificationTag,
      managePath,
    });
  }, [
    allowLocalNotification,
    dueLabel,
    isZh,
    managePath,
    notificationTag,
    permission,
    snapshot.state,
    title,
  ]);

  async function enableNotifications(): Promise<void> {
    if (!("Notification" in window)) {
      setPermission("unsupported");
      return;
    }
    setPermissionBusy(true);
    try {
      const next = await Notification.requestPermission();
      setPermission(next);
      if (
        next === "granted" &&
        allowLocalNotification &&
        snapshot.state === "due" &&
        !notifiedRef.current
      ) {
        notifiedRef.current = true;
        fireLocalNotification({
          title,
          body: isZh ? `预定时间：${dueLabel}` : `Scheduled for ${dueLabel}`,
          tag: notificationTag,
          managePath,
        });
      }
    } finally {
      setPermissionBusy(false);
    }
  }

  const showEnableControl =
    allowLocalNotification &&
    (permission === "default" || permission === "checking");

  return (
    <div
      className={styles.countdown}
      data-state={snapshot.state}
      data-testid="live-countdown"
    >
      <p className={styles.countdownLabel}>
        {snapshot.state === "due"
          ? isZh
            ? "时间到"
            : "Time’s up"
          : isZh
            ? "距离提醒还剩"
            : "Time remaining"}
      </p>
      <p
        className={styles.countdownDisplay}
        aria-live="polite"
        aria-atomic="true"
        role="timer"
        aria-label={
          snapshot.state === "due"
            ? isZh
              ? "提醒已到期"
              : "Reminder is due"
            : isZh
              ? `倒计时 ${snapshot.display}`
              : `Countdown ${snapshot.display}`
        }
      >
        {snapshot.display}
      </p>
      <p className={styles.countdownMeta}>
        <span className={styles.countdownTitle}>{title}</span>
        <span className={styles.countdownDueAt}>
          {isZh ? `预定：${dueLabel}` : `Due ${dueLabel}`}
        </span>
      </p>
      {snapshot.state === "due" ? (
        <p className={styles.dueBanner} role="alert">
          {isZh
            ? "提醒时间已到。即使系统通知被拦截，此页面也会保持到期提示。"
            : "This reminder is due. This page keeps the alert even if system notifications are blocked."}
        </p>
      ) : null}
      {showEnableControl ? (
        <button
          type="button"
          className={styles.countdownNotifyButton}
          onClick={() => void enableNotifications()}
          disabled={permissionBusy || permission === "checking"}
        >
          {permissionBusy
            ? isZh
              ? "正在开启…"
              : "Enabling…"
            : isZh
              ? "开启浏览器通知"
              : "Enable browser notifications"}
        </button>
      ) : null}
      {allowLocalNotification && permission === "denied" ? (
        <p className={styles.countdownHint} role="status">
          {isZh
            ? "浏览器通知已被阻止。到期时此页面仍会显示提示。"
            : "Browser notifications are blocked. This page will still show when time is up."}
        </p>
      ) : null}
      {!allowLocalNotification ? (
        <p className={styles.countdownHint} role="status">
          {isZh
            ? "此浏览器已启用推送投递；到期时由系统通知送达，页面不再重复弹出本地通知。"
            : "This browser already uses push delivery. The system notification handles due time—no duplicate local alert."}
        </p>
      ) : null}
    </div>
  );
}
