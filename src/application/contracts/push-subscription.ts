import { z } from "zod";

const base64Url = /^[A-Za-z0-9_-]+$/;
const pushSubscriptionError = "Enable notifications again in this browser.";

/** Normalize standard Base64 or Base64URL (with or without padding) to Base64URL. */
export function toBase64UrlKey(value: string): string {
  return value.replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/u, "");
}

/** Coerce browser `expirationTime` values (`null`, `0`, floats) into a schema-safe form. */
export function normalizePushExpirationTime(
  value: unknown,
): number | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return null;
  }
  return Math.trunc(value);
}

function isBlockedIpv4(hostname: string): boolean {
  const octets = hostname.split(".").map(Number);
  if (
    octets.length !== 4 ||
    octets.some((octet) => !Number.isInteger(octet) || octet < 0 || octet > 255)
  ) {
    return false;
  }

  const [first = -1, second = -1] = octets;
  return (
    first === 0 ||
    first === 10 ||
    first === 127 ||
    (first === 100 && second >= 64 && second <= 127) ||
    (first === 169 && second === 254) ||
    (first === 172 && second >= 16 && second <= 31) ||
    (first === 192 && second === 168) ||
    first >= 224
  );
}

function isBlockedIpv6(hostname: string): boolean {
  const normalized = hostname.replace(/^\[|\]$/g, "").toLowerCase();
  // Only inspect address literals. DNS names like fcm.googleapis.com must not
  // match the fc00::/7 ULA prefix check just because they start with "fc".
  if (!normalized.includes(":")) {
    return false;
  }
  return (
    normalized === "::" ||
    normalized === "::1" ||
    normalized.startsWith("fc") ||
    normalized.startsWith("fd") ||
    /^fe[89ab]/.test(normalized)
  );
}

function safePushEndpoint(value: string): boolean {
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.username !== "" ||
      url.password !== "" ||
      url.hash !== "" ||
      (url.port !== "" && url.port !== "443")
    ) {
      return false;
    }
    const hostname = url.hostname.toLowerCase();
    if (
      hostname === "localhost" ||
      hostname.endsWith(".local") ||
      hostname.endsWith(".localhost") ||
      isBlockedIpv4(hostname) ||
      isBlockedIpv6(hostname)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const pushKeySchema = (min: number, max: number) =>
  z
    .string()
    .transform(toBase64UrlKey)
    .pipe(
      z
        .string()
        .min(min, pushSubscriptionError)
        .max(max, pushSubscriptionError)
        .regex(base64Url, pushSubscriptionError),
    );

export const pushSubscriptionSchema = z.object({
  endpoint: z
    .string()
    .max(2048)
    .refine(safePushEndpoint, pushSubscriptionError),
  expirationTime: z.preprocess(
    normalizePushExpirationTime,
    z.number().int().positive().nullable().optional(),
  ),
  keys: z.object({
    // Real P-256 uncompressed public keys are 65 bytes → 87–88 Base64 chars.
    p256dh: pushKeySchema(80, 100),
    // Real auth secrets are 16 bytes → 22–24 Base64 chars.
    auth: pushKeySchema(20, 32),
  }),
});

export type PushSubscriptionInput = z.infer<typeof pushSubscriptionSchema>;
