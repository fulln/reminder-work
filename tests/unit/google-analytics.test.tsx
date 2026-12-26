import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import {
  normalizeGoogleAnalyticsId,
  resolveGoogleAnalyticsIdForOrigin,
  shouldTrackWithGoogleAnalytics,
} from "../../src/presentation/google-analytics";
import {
  GoogleAnalyticsHead,
  GoogleAnalyticsLoader,
} from "../../src/presentation/GoogleAnalyticsLoader";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

afterEach(() => {
  cleanup();
  document.getElementById("reminders-work-google-analytics")?.remove();
  document.getElementById("reminders-work-google-analytics-init")?.remove();
  const analyticsWindow = window as AnalyticsWindow;
  delete analyticsWindow.dataLayer;
  delete analyticsWindow.gtag;
  document.title = "";
});

describe("Google Analytics policy", () => {
  it("accepts GA4 measurement IDs and rejects unsafe configuration", () => {
    expect(normalizeGoogleAnalyticsId(" g-abc1234567 ")).toBe("G-ABC1234567");
    expect(normalizeGoogleAnalyticsId("GTM-ABC1234")).toBeNull();
    expect(normalizeGoogleAnalyticsId("G-ABC</script>")).toBeNull();
    expect(normalizeGoogleAnalyticsId(undefined)).toBeNull();
  });

  it.each([
    "http://127.0.0.1:8787",
    "http://localhost:5173",
    "https://reminder-work.fulln.workers.dev",
    "https://example.com",
  ])("disables the measurement ID on non-production origins: %s", (origin) => {
    expect(
      resolveGoogleAnalyticsIdForOrigin(origin, "G-X76GCSDJV2"),
    ).toBeNull();
  });

  it.each(["https://reminders.work", "https://www.reminders.work"])(
    "enables the measurement ID on production origins: %s",
    (origin) => {
      expect(resolveGoogleAnalyticsIdForOrigin(origin, " g-x76gcsdjv2 ")).toBe(
        "G-X76GCSDJV2",
      );
    },
  );

  it.each([
    "/",
    "/about",
    "/zh/about",
    "/zh/contact",
    "/zh/import",
    "/privacy/",
    "/online-reminder",
    "/zh/deadline-reminder",
    "/x-follow-reminder",
    "/zh/x-follow-reminder",
    "/blog",
    "/zh/blog",
    "/blog/kiyomizu-dera-kyoto",
    "/zh/blog/okinawa-churaumi-aquarium",
  ])("tracks only known public content: %s", (pathname) => {
    expect(shouldTrackWithGoogleAnalytics(pathname)).toBe(true);
  });

  it.each([
    "/reminders",
    "/manage/private-token",
    "/verify/private-token",
    "/unsubscribe/private-token",
    "/calendar/private-token",
    "/auth/login",
    "/unknown-reminder",
    "/blog/unknown/nested",
  ])("excludes operational and unknown routes: %s", (pathname) => {
    expect(shouldTrackWithGoogleAnalytics(pathname)).toBe(false);
  });

  it("renders standard head scripts on public pages", () => {
    render(
      <GoogleAnalyticsHead
        measurementId="G-ABC1234567"
        pathname="/online-reminder"
      />,
    );

    const script = document.getElementById("reminders-work-google-analytics");
    expect(script).not.toBeNull();
    expect(script?.getAttribute("src")).toBe(
      "https://www.googletagmanager.com/gtag/js?id=G-ABC1234567",
    );

    const inlineScript = document.getElementById(
      "reminders-work-google-analytics-init",
    );
    expect(inlineScript?.textContent).toContain(
      "function gtag(){dataLayer.push(arguments);}",
    );
    expect(inlineScript?.textContent).toContain(
      "gtag('config','G-ABC1234567')",
    );
  });

  it("does not render head script on sensitive routes", () => {
    render(
      <GoogleAnalyticsHead
        measurementId="G-ABC1234567"
        pathname="/manage/private-token"
      />,
    );

    expect(
      document.getElementById("reminders-work-google-analytics"),
    ).toBeNull();
  });

  it("tracks SPA navigation via loader", () => {
    const analyticsWindow = window as AnalyticsWindow;
    analyticsWindow.dataLayer = [];
    analyticsWindow.gtag = function gtag(...args: unknown[]) {
      analyticsWindow.dataLayer?.push(args);
    };

    const { rerender } = render(
      <GoogleAnalyticsLoader
        measurementId="G-ABC1234567"
        pathname="/online-reminder"
      />,
    );

    // Initial render shouldn't duplicate head config
    expect(analyticsWindow.dataLayer.length).toBe(0);

    // Navigate to another public page
    rerender(
      <GoogleAnalyticsLoader measurementId="G-ABC1234567" pathname="/about" />,
    );

    expect(analyticsWindow.dataLayer.length).toBe(1);
    const lastCommand = Array.from(
      analyticsWindow.dataLayer[0] as ArrayLike<unknown>,
    );
    expect(lastCommand[0]).toBe("event");
    expect(lastCommand[1]).toBe("page_view");
  });
});
