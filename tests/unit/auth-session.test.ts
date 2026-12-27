import { describe, expect, it } from "vitest";

import {
  authReturnCookieName,
  authSessionCookieName,
  clearAuthReturnCookie,
  clearAuthSessionCookie,
  createAuthReturnCookie,
  createAuthSessionCookie,
  normalizeAuthReturnTo,
  readAuthReturnTo,
  readAuthSessionToken,
} from "../../src/presentation/auth-session.server";

describe("authentication session cookie", () => {
  it("round-trips an opaque token through an HttpOnly production cookie", () => {
    const cookie = createAuthSessionCookie({
      sessionToken: "opaque/token+value",
      expiresAt: "2026-08-10T13:00:00Z",
      secure: true,
    });

    expect(cookie).toContain(`${authSessionCookieName}=opaque%2Ftoken%2Bvalue`);
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("SameSite=Lax");
    expect(cookie).toContain("Secure");
    expect(readAuthSessionToken(cookie)).toBe("opaque/token+value");
  });

  it("clears the same cookie without exposing the token", () => {
    const cookie = clearAuthSessionCookie(true);
    expect(cookie).toContain(`${authSessionCookieName}=`);
    expect(cookie).toContain("Max-Age=0");
    expect(cookie).toContain("HttpOnly");
  });
});

describe("authentication return cookie", () => {
  it("round-trips only supported import destinations", () => {
    const cookie = createAuthReturnCookie(
      "/zh/import?url=https%3A%2F%2Fexample.com%2Ftrip.ics",
      true,
    );

    expect(cookie).toContain(`${authReturnCookieName}=`);
    expect(cookie).toContain("Path=/auth");
    expect(cookie).toContain("HttpOnly");
    expect(cookie).toContain("Max-Age=600");
    expect(readAuthReturnTo(cookie)).toBe(
      "/zh/import?url=https%3A%2F%2Fexample.com%2Ftrip.ics",
    );
  });

  it("allows account and import return destinations", () => {
    expect(normalizeAuthReturnTo("/settings/email")).toBe("/settings/email");
    expect(normalizeAuthReturnTo("/reminders")).toBe("/reminders");
    expect(normalizeAuthReturnTo("/reminders/abc")).toBe("/reminders/abc");
    expect(normalizeAuthReturnTo("/import")).toBe("/import");
  });

  it("rejects external and unrelated return destinations", () => {
    expect(normalizeAuthReturnTo("https://example.com/collect")).toBeNull();
    expect(normalizeAuthReturnTo("//example.com/collect")).toBeNull();
    expect(normalizeAuthReturnTo("/auth/login")).toBeNull();
    expect(normalizeAuthReturnTo("/online-reminder")).toBeNull();
  });

  it("clears the short-lived return cookie after callback", () => {
    const cookie = clearAuthReturnCookie(true);
    expect(cookie).toContain(`${authReturnCookieName}=`);
    expect(cookie).toContain("Path=/auth");
    expect(cookie).toContain("Max-Age=0");
  });
});
