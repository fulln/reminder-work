import { describe, expect, it, vi } from "vitest";

import { toBase64UrlKey } from "../../src/application/contracts/push-subscription";
import { serializeSubscription } from "../../src/presentation/features/reminder-composer/serialize-push-subscription";

describe("serializeSubscription", () => {
  it("normalizes browser Base64 keys and expirationTime for form submission", () => {
    const p256dhBytes = Buffer.alloc(65, 0x22);
    p256dhBytes[0] = 0x04;
    p256dhBytes[5] = 0xfb;
    const authBytes = Buffer.alloc(16, 0x2f);
    const p256dh = p256dhBytes.toString("base64");
    const auth = authBytes.toString("base64");
    expect(p256dh).toMatch(/[+/=]/);
    expect(auth).toMatch(/[+/=]/);

    const subscription = {
      toJSON: () => ({
        endpoint: "https://fcm.googleapis.com/fcm/send/unit",
        expirationTime: null,
        keys: { p256dh, auth },
      }),
    } as unknown as PushSubscription;

    const serialized = serializeSubscription(subscription);
    const parsed = JSON.parse(serialized) as {
      endpoint: string;
      expirationTime: number | null;
      keys: { p256dh: string; auth: string };
    };

    expect(parsed.endpoint).toBe("https://fcm.googleapis.com/fcm/send/unit");
    expect(parsed.expirationTime).toBeNull();
    expect(parsed.keys.p256dh).toBe(toBase64UrlKey(p256dh));
    expect(parsed.keys.auth).toBe(toBase64UrlKey(auth));
    expect(parsed.keys.p256dh).not.toMatch(/[+/=]/);
    expect(parsed.keys.auth).not.toMatch(/[+/=]/);
  });

  it("coerces expirationTime 0 to null and truncates floats", () => {
    const subscription = {
      toJSON: () => ({
        endpoint: "https://web.push.apple.com/unit",
        expirationTime: 0,
        keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
      }),
    } as unknown as PushSubscription;

    expect(JSON.parse(serializeSubscription(subscription))).toMatchObject({
      expirationTime: null,
    });

    const floated = {
      toJSON: () => ({
        endpoint: "https://updates.push.services.mozilla.com/wpush/v2/unit",
        expirationTime: 99.9,
        keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
      }),
    } as unknown as PushSubscription;
    expect(JSON.parse(serializeSubscription(floated))).toMatchObject({
      expirationTime: 99,
    });
  });

  it("rejects incomplete PushSubscription JSON", () => {
    const subscription = {
      toJSON: () => ({ endpoint: "https://example.com" }),
    } as unknown as PushSubscription;
    expect(() => serializeSubscription(subscription)).toThrow(
      "PUSH_SUBSCRIPTION_INVALID",
    );
    vi.clearAllMocks();
  });
});
