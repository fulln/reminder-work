import { RouterContextProvider } from "react-router";
import { describe, expect, it, vi } from "vitest";

import type { AuthServicePort } from "../../src/application/ports/auth-service";
import type { ApplicationServices } from "../../src/presentation/server-context";
import { applicationServicesContext } from "../../src/presentation/server-context";
import {
  headers,
  loader,
  meta,
} from "../../src/presentation/routes/email-settings";

function contextWith(auth: AuthServicePort) {
  const unavailable = (requestId: string) =>
    Promise.resolve({
      ok: false as const,
      requestId,
      error: { code: "UNAVAILABLE", retryable: false },
    });
  const services: ApplicationServices = {
    requestId: "request-1",
    showLocalVerificationPreview: false,
    turnstileSiteKey: "site-key",
    vapidPublicKey: "vapid-public-key",
    googleAnalyticsId: null,
    auth,
    authCallbackUrl: "https://reminders.work/auth/callback",
    authLoginUrl:
      "https://auth.elemvisual.com/auth/login?site=reminder-work&return_to=https%3A%2F%2Freminders.work%2Fauth%2Fcallback",
    secureAuthCookie: true,
    slackAvailable: false,
    reviewReminder: vi.fn(),
    createReminder: () => unavailable("request-1"),
    verifyReminder: () => unavailable("request-1"),
    getCalendarFeed: () => Promise.resolve(null),
    createHostedIcsFeed: () => unavailable("request-1"),
    getHostedIcsFeed: () => Promise.resolve(null),
    getReminderView: () => unavailable("request-1"),
    manageReminder: () => unavailable("request-1"),
    unsubscribe: () => unavailable("request-1"),
    listOwnedReminders: () => unavailable("request-1"),
    getOwnedReminderView: () => unavailable("request-1"),
    manageOwnedReminder: () => unavailable("request-1"),
    getEmailSettings: () => unavailable("request-1"),
    forgetSavedEmailRecipient: () => unavailable("request-1"),
    verifyEmailIdentity: () => unavailable("request-1"),
    listDeliveryDestinations: () =>
      Promise.resolve({
        ok: true,
        requestId: "request-1",
        data: { destinations: [] },
      }),
    createWebhookDestination: () => unavailable("request-1"),
    testDeliveryDestination: () => unavailable("request-1"),
    setDeliveryDestinationEnabled: () => unavailable("request-1"),
    deleteDeliveryDestination: () => unavailable("request-1"),
    beginSlackConnection: () => unavailable("request-1"),
    finishSlackConnection: () => unavailable("request-1"),
    sendFeedback: () => unavailable("request-1"),
  };
  const context = new RouterContextProvider();
  context.set(applicationServicesContext, services);
  return context;
}

describe("email settings route SEO", () => {
  it("declares noindex meta and X-Robots-Tag headers", () => {
    expect(meta({} as never)).toEqual(
      expect.arrayContaining([
        { name: "robots", content: "noindex, nofollow" },
      ]),
    );
    expect(headers()).toMatchObject({
      "X-Robots-Tag": "noindex, nofollow",
    });
  });

  it("serves an unauthenticated soft wall instead of redirecting crawlers away", async () => {
    const auth: AuthServicePort = {
      startOAuth: vi.fn(),
      validateSession: vi.fn(),
      logout: vi.fn(),
    };

    const result = await loader({
      request: new Request("https://reminders.work/settings/email"),
      context: contextWith(auth),
      params: {},
    } as never);

    expect(result).toEqual({
      unauthenticated: true,
      signInHref: "/auth/login?return_to=%2Fsettings%2Femail",
    });
  });
});
