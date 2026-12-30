export const authSessionCookieName = "reminder_auth_session";
export const authReturnCookieName = "reminder_auth_return";

function readCookieValue(
  cookieHeader: string | null,
  cookieName: string,
): string | null {
  if (cookieHeader === null) return null;
  for (const part of cookieHeader.split(";")) {
    const separator = part.indexOf("=");
    if (separator === -1) continue;
    if (part.slice(0, separator).trim() !== cookieName) continue;
    const value = part.slice(separator + 1).trim();
    if (value.length === 0) return null;
    try {
      return decodeURIComponent(value);
    } catch {
      return null;
    }
  }
  return null;
}

export function readAuthSessionToken(
  cookieHeader: string | null,
): string | null {
  return readCookieValue(cookieHeader, authSessionCookieName);
}

function isAllowedAuthReturnPath(pathname: string): boolean {
  return (
    pathname === "/import" ||
    pathname === "/zh/import" ||
    pathname === "/reminders" ||
    pathname === "/settings/email" ||
    pathname.startsWith("/reminders/")
  );
}

export function normalizeAuthReturnTo(value: string | null): string | null {
  if (value === null || !value.startsWith("/") || value.startsWith("//")) {
    return null;
  }

  try {
    const url = new URL(value, "https://reminders.work");
    if (url.origin !== "https://reminders.work") return null;
    if (!isAllowedAuthReturnPath(url.pathname)) {
      return null;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

export function readAuthReturnTo(cookieHeader: string | null): string | null {
  return normalizeAuthReturnTo(
    readCookieValue(cookieHeader, authReturnCookieName),
  );
}

export function createAuthReturnCookie(
  returnTo: string,
  secure: boolean,
): string {
  const normalized = normalizeAuthReturnTo(returnTo);
  if (normalized === null)
    throw new Error("Invalid authentication return URL.");
  const parts = [
    `${authReturnCookieName}=${encodeURIComponent(normalized)}`,
    "Path=/auth",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=600",
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export function clearAuthReturnCookie(secure: boolean): string {
  const parts = [
    `${authReturnCookieName}=`,
    "Path=/auth",
    "HttpOnly",
    "SameSite=Lax",
    "Expires=Thu, 01 Jan 1970 00:00:00 GMT",
    "Max-Age=0",
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export function createAuthSessionCookie(input: {
  readonly sessionToken: string;
  readonly expiresAt: string;
  readonly secure: boolean;
}): string {
  const expiresAt = new Date(input.expiresAt);
  if (Number.isNaN(expiresAt.getTime())) {
    throw new Error("Invalid authentication session expiry.");
  }
  const parts = [
    `${authSessionCookieName}=${encodeURIComponent(input.sessionToken)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Expires=${expiresAt.toUTCString()}`,
  ];
  if (input.secure) parts.push("Secure");
  return parts.join("; ");
}

export function clearAuthSessionCookie(secure: boolean): string {
  const parts = [
    `${authSessionCookieName}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Expires=Thu, 01 Jan 1970 00:00:00 GMT",
    "Max-Age=0",
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}
