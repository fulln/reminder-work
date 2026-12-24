import { describe, expect, it } from "vitest";

import {
  normalizePushExpirationTime,
  pushSubscriptionSchema,
  toBase64UrlKey,
} from "../../src/application/contracts/push-subscription";
import {
  decryptJson,
  encryptJson,
  keyedDigest,
  stableDigest,
} from "../../src/infrastructure/cloudflare/crypto/encrypted-json";

describe("push subscription boundary", () => {
  const subscription = {
    endpoint: "https://push.example.com/send/opaque",
    keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
  };

  it("accepts public HTTPS push endpoints and rejects unsafe endpoints", () => {
    expect(pushSubscriptionSchema.safeParse(subscription).success).toBe(true);
    for (const endpoint of [
      "https://localhost/send/opaque",
      "https://app.localhost/send/opaque",
      "https://127.0.0.1/send/opaque",
      "https://10.0.0.1/send/opaque",
      "https://172.16.0.1/send/opaque",
      "https://192.168.1.1/send/opaque",
      "https://[::1]/send/opaque",
      "https://[fc00::1]/send/opaque",
      "https://[fd12::1]/send/opaque",
      "https://push.example.com:8443/send/opaque",
    ]) {
      expect(
        pushSubscriptionSchema.safeParse({ ...subscription, endpoint }).success,
        endpoint,
      ).toBe(false);
    }
  });

  it("accepts real browser push endpoint hosts including Chrome FCM", () => {
    for (const endpoint of [
      "https://fcm.googleapis.com/fcm/send/abc123",
      "https://fcm.googleapis.com/wp/abc123",
      "https://web.push.apple.com/Qabc123",
      "https://updates.push.services.mozilla.com/wpush/v2/abc123",
      "https://wns2-bn1p.notify.windows.com/w/?token=abc",
    ]) {
      expect(
        pushSubscriptionSchema.safeParse({ ...subscription, endpoint }).success,
        endpoint,
      ).toBe(true);
    }
  });

  it("normalizes standard Base64 and padded Base64URL push keys", () => {
    // Real P-256 (65 bytes) and auth (16 bytes) as Chrome may emit with + / =.
    const p256dhBytes = Buffer.alloc(65, 0x11);
    p256dhBytes[0] = 0x04;
    p256dhBytes[10] = 0xfb;
    p256dhBytes[20] = 0xff;
    const authBytes = Buffer.alloc(16, 0xfe);
    authBytes[0] = 0x2b;
    const p256dhStandard = p256dhBytes.toString("base64");
    const authStandard = authBytes.toString("base64");
    expect(p256dhStandard.length).toBeGreaterThanOrEqual(87);
    expect(p256dhStandard.length).toBeLessThanOrEqual(88);
    expect(authStandard.length).toBeGreaterThanOrEqual(22);
    expect(authStandard.length).toBeLessThanOrEqual(24);
    expect(p256dhStandard).toMatch(/[+/=]/);
    expect(authStandard).toMatch(/[+/=]/);

    const parsed = pushSubscriptionSchema.safeParse({
      endpoint: "https://fcm.googleapis.com/fcm/send/chrome-real",
      expirationTime: null,
      keys: {
        p256dh: p256dhStandard,
        auth: authStandard,
      },
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.keys.p256dh).toBe(toBase64UrlKey(p256dhStandard));
      expect(parsed.data.keys.auth).toBe(toBase64UrlKey(authStandard));
      expect(parsed.data.keys.p256dh).not.toMatch(/[+/=]/);
      expect(parsed.data.keys.auth).not.toMatch(/[+/=]/);
      expect(parsed.data.keys.p256dh.length).toBeGreaterThanOrEqual(80);
      expect(parsed.data.keys.auth.length).toBeGreaterThanOrEqual(20);
      expect(parsed.data.expirationTime).toBeNull();
    }
  });

  it("accepts Chrome/Safari/Firefox-shaped payloads with expirationTime edge cases", () => {
    const chromeLike = {
      endpoint: "https://fcm.googleapis.com/fcm/send/opaque",
      expirationTime: null as number | null,
      keys: {
        p256dh: `${"C".repeat(86)}=`,
        auth: `${"D".repeat(22)}==`,
      },
    };
    const safariLike = {
      endpoint: "https://web.push.apple.com/opaque",
      expirationTime: 0,
      keys: {
        p256dh: "E".repeat(87),
        auth: "F".repeat(22),
      },
    };
    const firefoxLike = {
      endpoint: "https://updates.push.services.mozilla.com/wpush/v2/opaque",
      expirationTime: 1_735_041_600_000.7,
      keys: {
        p256dh: "G".repeat(87),
        auth: "H".repeat(22),
      },
    };

    expect(pushSubscriptionSchema.safeParse(chromeLike).success).toBe(true);
    const safari = pushSubscriptionSchema.safeParse(safariLike);
    expect(safari.success).toBe(true);
    if (safari.success) {
      expect(safari.data.expirationTime).toBeNull();
    }
    const firefox = pushSubscriptionSchema.safeParse(firefoxLike);
    expect(firefox.success).toBe(true);
    if (firefox.success) {
      expect(firefox.data.expirationTime).toBe(1_735_041_600_000);
    }
  });

  it("normalizes expirationTime helpers for null, zero, and floats", () => {
    expect(normalizePushExpirationTime(undefined)).toBeUndefined();
    expect(normalizePushExpirationTime(null)).toBeNull();
    expect(normalizePushExpirationTime(0)).toBeNull();
    expect(normalizePushExpirationTime(-1)).toBeNull();
    expect(normalizePushExpirationTime(12.9)).toBe(12);
  });

  it("encrypts endpoint and key material at rest", async () => {
    const ciphertext = await encryptJson(subscription, "test-key-material");
    expect(ciphertext).not.toContain(subscription.endpoint);
    expect(ciphertext).not.toContain(subscription.keys.p256dh);
    await expect(decryptJson(ciphertext, "test-key-material")).resolves.toEqual(
      subscription,
    );
  });

  it("uses a keyed digest for correlatable private identifiers", async () => {
    const value = "recipient@example.com";
    const first = await keyedDigest(value, "first-secret-key");
    const second = await keyedDigest(value, "second-secret-key");

    expect(first).not.toBe(await stableDigest(value));
    expect(first).not.toBe(second);
    expect(first).toBe(await keyedDigest(value, "first-secret-key"));
  });
});
