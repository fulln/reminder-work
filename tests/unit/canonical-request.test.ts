import { describe, expect, it } from "vitest";

import { canonicalRedirectFor } from "../../src/infrastructure/cloudflare/http/canonical-request";

describe("canonical production origin", () => {
  it.each([
    [
      "http://reminders.work/meeting-reminder?utm_source=gsc",
      "https://reminders.work/meeting-reminder?utm_source=gsc",
    ],
    [
      "http://www.reminders.work/deadline-reminder",
      "https://reminders.work/deadline-reminder",
    ],
    [
      "https://www.reminders.work/online-reminder",
      "https://reminders.work/online-reminder",
    ],
  ])("redirects %s to the canonical URL", (source, destination) => {
    const response = canonicalRedirectFor(new Request(source));

    expect(response?.status).toBe(301);
    expect(response?.headers.get("location")).toBe(destination);
  });

  it.each([
    "https://reminders.work/meeting-reminder?utm_source=gsc",
    "http://localhost:5173/meeting-reminder",
    "https://reminder-work.example.workers.dev/meeting-reminder",
  ])("leaves canonical and development origins unchanged: %s", (url) => {
    expect(canonicalRedirectFor(new Request(url))).toBeNull();
  });
});
