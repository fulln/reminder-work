import {
  normalizePushExpirationTime,
  toBase64UrlKey,
} from "../../../application/contracts/push-subscription";

function normalizeSubscriptionPayload(raw: {
  readonly endpoint: string;
  readonly expirationTime?: unknown;
  readonly keys: { readonly p256dh: string; readonly auth: string };
}): string {
  const expirationTime = normalizePushExpirationTime(raw.expirationTime);
  return JSON.stringify({
    endpoint: raw.endpoint,
    ...(expirationTime === undefined ? {} : { expirationTime }),
    keys: {
      p256dh: toBase64UrlKey(raw.keys.p256dh),
      auth: toBase64UrlKey(raw.keys.auth),
    },
  });
}

export function serializeSubscription(subscription: PushSubscription): string {
  const value = subscription.toJSON();
  if (
    typeof value.endpoint !== "string" ||
    typeof value.keys?.p256dh !== "string" ||
    typeof value.keys.auth !== "string"
  ) {
    throw new Error("PUSH_SUBSCRIPTION_INVALID");
  }
  return normalizeSubscriptionPayload({
    endpoint: value.endpoint,
    expirationTime: value.expirationTime,
    keys: { p256dh: value.keys.p256dh, auth: value.keys.auth },
  });
}

export function normalizeStoredSubscription(raw: string): string {
  try {
    const parsed = JSON.parse(raw) as {
      endpoint?: unknown;
      expirationTime?: unknown;
      keys?: { p256dh?: unknown; auth?: unknown };
    };
    if (
      typeof parsed.endpoint !== "string" ||
      typeof parsed.keys?.p256dh !== "string" ||
      typeof parsed.keys.auth !== "string"
    ) {
      return raw;
    }
    return normalizeSubscriptionPayload({
      endpoint: parsed.endpoint,
      expirationTime: parsed.expirationTime,
      keys: { p256dh: parsed.keys.p256dh, auth: parsed.keys.auth },
    });
  } catch {
    return raw;
  }
}
