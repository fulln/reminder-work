import { useEffect, useRef, useState } from "react";

import styles from "./ReminderComposer.module.css";
import {
  normalizeStoredSubscription,
  serializeSubscription,
} from "./serialize-push-subscription";

type PushState =
  | "checking"
  | "available"
  | "enabling"
  | "ready"
  | "denied"
  | "denied-again"
  | "unsupported"
  | "error";

function applicationServerKey(value: string): Uint8Array<ArrayBuffer> {
  const padded = value.replaceAll("-", "+").replaceAll("_", "/");
  const binary = atob(padded.padEnd(Math.ceil(padded.length / 4) * 4, "="));
  const output = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    output[index] = binary.charCodeAt(index);
  }
  return output;
}

function supportsWebPush(publicKey: string): boolean {
  return (
    publicKey !== "" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

async function showTestNotification(
  registration: ServiceWorkerRegistration,
  locale: "en" | "zh-CN",
): Promise<void> {
  const isZh = locale === "zh-CN";
  await registration.showNotification(
    isZh ? "Reminders.work 已准备就绪" : "Reminders.work is ready",
    {
      body: isZh
        ? "此浏览器现在可以接收您的提醒。"
        : "This browser can receive your reminders.",
      tag: "reminders-work-test",
      icon: "/icons/icon-192.png",
      data: { url: "/" },
    },
  );
}

async function existingPushSubscription(): Promise<PushSubscription | null> {
  const registration = await navigator.serviceWorker.getRegistration("/");
  if (registration === undefined) {
    return null;
  }
  return registration.pushManager.getSubscription();
}

export function WebPushField({
  publicKey,
  initialSubscription = "",
  fieldError,
  locale = "en",
  onReady,
}: {
  readonly publicKey: string;
  readonly initialSubscription?: string;
  readonly fieldError?: readonly string[];
  readonly locale?: "en" | "zh-CN";
  readonly onReady?: () => void;
}) {
  const isZh = locale === "zh-CN";
  const [state, setState] = useState<PushState>("checking");
  const [subscription, setSubscription] = useState(() =>
    initialSubscription === ""
      ? ""
      : normalizeStoredSubscription(initialSubscription),
  );
  const [testNotificationFailed, setTestNotificationFailed] = useState(false);
  const [subscriptionError, setSubscriptionError] = useState("");
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  function acceptSubscription(serialized: string): void {
    setSubscription(serialized);
    setState("ready");
    onReadyRef.current?.();
  }

  useEffect(() => {
    let cancelled = false;

    async function resolveInitialState(): Promise<void> {
      if (!supportsWebPush(publicKey)) {
        if (!cancelled) setState("unsupported");
        return;
      }
      if (Notification.permission === "denied") {
        if (!cancelled) setState("denied");
        return;
      }
      if (initialSubscription !== "") {
        if (!cancelled) {
          // Seeded values come from a prior submit. Normalize keys, but do NOT
          // call onReady — a fresh server pushSubscription error must stay visible.
          setSubscription(normalizeStoredSubscription(initialSubscription));
          setState("ready");
        }
        return;
      }
      if (Notification.permission === "granted") {
        try {
          const existing = await existingPushSubscription();
          if (cancelled) return;
          if (existing !== null) {
            const serialized = serializeSubscription(existing);
            setSubscription(serialized);
            setState("ready");
            onReadyRef.current?.();
            return;
          }
        } catch {
          // Fall through to the enable prompt when reuse is unavailable.
        }
      }
      if (!cancelled) setState("available");
    }

    void resolveInitialState();
    return () => {
      cancelled = true;
    };
  }, [initialSubscription, publicKey]);

  async function enable(): Promise<void> {
    if (!supportsWebPush(publicKey)) {
      setState("unsupported");
      return;
    }
    const wasDenied = state === "denied" || state === "denied-again";
    setSubscriptionError("");
    setTestNotificationFailed(false);
    setState("enabling");
    let stage: "service-worker" | "subscription" = "service-worker";
    try {
      let permission = Notification.permission;
      if (permission === "default") {
        permission = await Notification.requestPermission();
      }
      if (permission !== "granted") {
        setState(wasDenied ? "denied-again" : "denied");
        return;
      }
      await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
      });
      const registration = await navigator.serviceWorker.ready;
      stage = "subscription";
      const existing = await registration.pushManager.getSubscription();
      const active =
        existing ??
        (await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: applicationServerKey(publicKey),
        }));
      acceptSubscription(serializeSubscription(active));
      try {
        await showTestNotification(registration, locale);
      } catch {
        setTestNotificationFailed(true);
      }
    } catch {
      setSubscriptionError(
        stage === "service-worker"
          ? isZh
            ? "通知设置未完成，请刷新页面后重试。"
            : "Notification setup did not finish. Reload this page and try again."
          : isZh
            ? "Chrome 无法创建推送订阅。请确认已允许通知，然后重试。"
            : "Chrome could not create a push subscription. Check that Notifications are allowed, then try again.",
      );
      setState("error");
    }
  }

  const showServerError = fieldError !== undefined && fieldError.length > 0;

  return (
    <div className={styles.pushField}>
      <input type="hidden" name="pushSubscription" value={subscription} />
      {state === "ready" && !showServerError ? (
        <div className={styles.pushReady} role="status">
          <strong>
            {isZh ? "浏览器通知已启用" : "Browser notifications enabled"}
          </strong>
          <small>
            {testNotificationFailed
              ? isZh
                ? "推送已启用，但测试通知未能显示。"
                : "Push is active, but the test notification could not be displayed."
              : isZh
                ? "此浏览器可以接收您的提醒。"
                : "This browser can receive your reminders."}
          </small>
        </div>
      ) : null}
      {state === "ready" && showServerError ? (
        <div className={styles.pushDenied}>
          <span role="alert">
            <strong>
              {isZh
                ? "浏览器通知需要重新启用"
                : "Browser notifications need a refresh"}
            </strong>
            <small id="pushSubscription-error">{fieldError.join(" ")}</small>
          </span>
          <button
            className={styles.retryPushButton}
            type="button"
            onClick={() => void enable()}
          >
            {isZh ? "重新启用浏览器通知" : "Enable notifications again"}
          </button>
        </div>
      ) : null}
      {state === "available" ||
      state === "checking" ||
      state === "enabling" ||
      state === "error" ? (
        <button
          className={styles.enablePushButton}
          type="button"
          onClick={() => void enable()}
          disabled={state === "checking" || state === "enabling"}
        >
          {state === "enabling"
            ? isZh
              ? "正在启用通知…"
              : "Enabling notifications…"
            : isZh
              ? "启用浏览器通知"
              : "Enable browser notifications"}
        </button>
      ) : null}
      {state === "unsupported" ? (
        <span className={styles.hint} role="status">
          {isZh
            ? "此处无法使用浏览器通知，请改用电子邮件。"
            : "Browser notifications are unavailable here. Choose Email instead."}
        </span>
      ) : null}
      {state === "denied" || state === "denied-again" ? (
        <div className={styles.pushDenied}>
          <span role="alert">
            <strong>
              {state === "denied-again"
                ? isZh
                  ? "通知仍被阻止"
                  : "Notifications are still blocked"
                : isZh
                  ? "通知已被阻止"
                  : "Notifications are blocked"}
            </strong>
            <small>
              {isZh
                ? "请从地址栏打开本站设置，将通知设为允许，然后重试。"
                : "Open this site's settings from the address bar, set Notifications to Allow, then retry."}
            </small>
          </span>
          <button
            className={styles.retryPushButton}
            type="button"
            onClick={() => void enable()}
          >
            {isZh ? "我已允许，重新尝试" : "I've allowed it — retry"}
          </button>
        </div>
      ) : null}
      {state === "error" ? (
        <span className={styles.fieldError} role="alert">
          {subscriptionError}
        </span>
      ) : null}
      {showServerError && state !== "ready" ? (
        <span className={styles.fieldError} id="pushSubscription-error">
          {fieldError.join(" ")}
        </span>
      ) : null}
    </div>
  );
}
