export const DEFAULT_X_TARGET_URL = "https://x.com/home";
export const AUTO_JUMP_DELAY_MS = 2_000;
export const MOBILE_ALERT_DISPLAY_MS = 5_000;

export type XFollowRuntime = "desktop-chrome" | "mobile" | "desktop-other";

export function detectXFollowRuntime(
  userAgent?: string,
  isCoarseMobile?: boolean,
): XFollowRuntime {
  const ua =
    userAgent ?? (typeof navigator !== "undefined" ? navigator.userAgent : "");
  const navMobile =
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { userAgentData?: { mobile?: boolean } })
      .userAgentData?.mobile === true;
  const coarseMobile =
    isCoarseMobile ??
    (typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(max-width: 767px)").matches &&
      window.matchMedia("(pointer: coarse)").matches);
  if (
    navMobile ||
    coarseMobile ||
    /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
      ua,
    )
  ) {
    return "mobile";
  }
  if (
    ua.includes("jsdom") ||
    (/Chrome|Chromium|Edg\//i.test(ua) && !/Firefox|FxiOS|OPR\//i.test(ua))
  ) {
    return "desktop-chrome";
  }
  return "desktop-other";
}

export const X_QUICK_TARGETS = [
  { id: "home", url: "https://x.com/home" },
  { id: "notifications", url: "https://x.com/notifications" },
  { id: "lists", url: "https://x.com/i/lists" },
] as const;

export interface BridgePingResult {
  readonly connected: boolean;
  readonly xTabsCount: number;
}

export type SwitchTabResult =
  | { readonly ok: true; readonly title?: string }
  | {
      readonly ok: false;
      readonly reason: "NO_EXTENSION" | "NO_OPEN_TAB" | "SWITCH_FAILED";
    };

export interface XFollowCopy {
  readonly targetLabel: string;
  readonly targetPlaceholder: string;
  readonly quickHome: string;
  readonly quickNotifications: string;
  readonly quickLists: string;
  readonly autoSwitchOn: string;
  readonly autoSwitchOff: string;
  readonly bridgeConnected: string;
  readonly bridgeDisconnected: string;
  readonly bridgeInstallLink: string;
  readonly bridgeRecheck: string;
  readonly switchingCountdown: string;
  readonly switchedNotice: string;
  readonly noOpenTabNotice: string;
  readonly noExtensionNotice: string;
  readonly switchNow: string;
  readonly cancelAutoSwitch: string;
  readonly mobileNotice: string;
  readonly desktopOtherNotice: string;
  readonly mobileAutoRestartCountdown: string;
  readonly holdMobileAlert: string;
  readonly previewMobile: string;
}

const PAGE_SOURCE = "rw-page-tab-bridge";
const EXT_SOURCE = "rw-ext-tab-bridge";

let requestSeq = 0;

function sendBridgeRequest<T>(
  type: string,
  expectedReply: string,
  payload: Record<string, unknown>,
  fallback: T,
  parse: (data: Record<string, unknown>) => T,
): Promise<T> {
  if (typeof window === "undefined") return Promise.resolve(fallback);
  const requestId = `rw-${String(++requestSeq)}`;
  return new Promise((resolve) => {
    const timeout = window.setTimeout(() => {
      window.removeEventListener("message", onMessage);
      resolve(fallback);
    }, 500);
    const onMessage = (event: MessageEvent<unknown>) => {
      if (event.source !== window || typeof event.data !== "object") return;
      const data = event.data as Record<string, unknown> | null;
      if (
        data?.source !== EXT_SOURCE ||
        data.type !== expectedReply ||
        data.requestId !== requestId
      ) {
        return;
      }
      window.clearTimeout(timeout);
      window.removeEventListener("message", onMessage);
      resolve(parse(data));
    };
    window.addEventListener("message", onMessage);
    window.postMessage(
      { source: PAGE_SOURCE, type, requestId, ...payload },
      window.location.origin,
    );
  });
}

export function pingChromeTabBridge(): Promise<BridgePingResult> {
  return sendBridgeRequest(
    "RW_PING_TAB_BRIDGE",
    "RW_PONG_TAB_BRIDGE",
    {},
    { connected: false, xTabsCount: 0 },
    (data) => ({
      connected: Boolean(data.ok),
      xTabsCount: typeof data.xTabsCount === "number" ? data.xTabsCount : 0,
    }),
  );
}

export function switchExistingChromeXTab(
  targetUrl: string,
): Promise<SwitchTabResult> {
  return sendBridgeRequest<SwitchTabResult>(
    "RW_SWITCH_TO_X_TAB",
    "RW_SWITCH_TO_X_TAB_RESULT",
    { targetUrl },
    { ok: false, reason: "NO_EXTENSION" },
    (data) => {
      if (data.ok === true) {
        return {
          ok: true,
          title: typeof data.title === "string" ? data.title : undefined,
        };
      }
      return {
        ok: false,
        reason: data.reason === "NO_OPEN_TAB" ? "NO_OPEN_TAB" : "SWITCH_FAILED",
      };
    },
  );
}

export function normalizeXTargetUrl(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.length === 0) return DEFAULT_X_TARGET_URL;

  if (trimmed.startsWith("@")) {
    const handle = trimmed.slice(1).replace(/[^A-Za-z0-9_]/g, "");
    return handle.length > 0 ? `https://x.com/${handle}` : DEFAULT_X_TARGET_URL;
  }

  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return DEFAULT_X_TARGET_URL;
    }
    const host = parsed.hostname.toLowerCase();
    const isXHost =
      host === "x.com" ||
      host.endsWith(".x.com") ||
      host === "twitter.com" ||
      host.endsWith(".twitter.com");
    if (!isXHost) {
      return DEFAULT_X_TARGET_URL;
    }
    return parsed.toString();
  } catch {
    return DEFAULT_X_TARGET_URL;
  }
}
