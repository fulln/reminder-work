import { useEffect, useRef } from "react";

import {
  normalizeGoogleAnalyticsId,
  shouldTrackWithGoogleAnalytics,
} from "./google-analytics";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function GoogleAnalyticsHead({
  measurementId,
  pathname,
}: {
  readonly measurementId: string | null | undefined;
  readonly pathname: string;
}) {
  const normalizedId = normalizeGoogleAnalyticsId(measurementId);
  if (normalizedId === null || !shouldTrackWithGoogleAnalytics(pathname)) {
    return null;
  }

  return (
    <>
      <script
        async
        id="reminders-work-google-analytics"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(normalizedId)}`}
      />
      <script
        id="reminders-work-google-analytics-init"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${normalizedId}');`,
        }}
      />
    </>
  );
}

export function GoogleAnalyticsLoader({
  measurementId,
  pathname,
}: {
  readonly measurementId: string | null | undefined;
  readonly pathname: string;
}) {
  const isFirstRender = useRef(true);

  useEffect(() => {
    const normalizedId = normalizeGoogleAnalyticsId(measurementId);
    if (normalizedId === null || !shouldTrackWithGoogleAnalytics(pathname)) {
      return;
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const analyticsWindow = window as AnalyticsWindow;
    if (typeof analyticsWindow.gtag === "function") {
      analyticsWindow.gtag("event", "page_view", {
        page_title: document.title,
        page_location: `${window.location.origin}${pathname}`,
      });
    }
  }, [measurementId, pathname]);

  return null;
}
