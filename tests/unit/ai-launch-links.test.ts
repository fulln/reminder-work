import { describe, expect, it } from "vitest";

import {
  createAssistantLaunch,
  itineraryConversionPrompt,
} from "../../src/presentation/features/ics-import/ai-launch-links";

describe("AI itinerary launch links", () => {
  it.each([
    ["chatgpt", "https://chatgpt.com/", "q"],
    ["claude", "https://claude.ai/new", "q"],
    ["gemini", "https://gemini.google.com/app", "query"],
  ] as const)(
    "prefills %s with the user's itinerary",
    (provider, origin, key) => {
      const launch = createAssistantLaunch(
        provider,
        "MU5101 lands at Narita at 14:20",
        "en",
      );

      const url = new URL(launch.url);
      expect(`${url.origin}${url.pathname}`).toBe(origin);
      expect(url.searchParams.get(key)).toContain(
        "MU5101 lands at Narita at 14:20",
      );
      expect(url.searchParams.get(key)).toContain("BEGIN:VCALENDAR");
      expect(launch.prefilled).toBe(true);
      expect(launch.prompt).toBe(url.searchParams.get(key));
    },
  );

  it("opens the provider without a query for oversized input while preserving the full clipboard prompt", () => {
    const launch = createAssistantLaunch(
      "chatgpt",
      "行程".repeat(5000),
      "zh-CN",
    );

    expect(launch.url).toBe("https://chatgpt.com/");
    expect(launch.prefilled).toBe(false);
    expect(launch.prompt).toContain("行程".repeat(5000));
  });

  it("opens DeepSeek and preserves the complete prompt for clipboard fallback", () => {
    const launch = createAssistantLaunch(
      "deepseek",
      "Meet at Narita airport at 14:20",
      "en",
    );

    expect(launch.url).toBe("https://chat.deepseek.com/");
    expect(launch.prefilled).toBe(false);
    expect(launch.prompt).toContain("Meet at Narita airport at 14:20");
    expect(launch.prompt).toContain("BEGIN:VCALENDAR");
  });

  it("keeps the conversion instructions localized", () => {
    expect(itineraryConversionPrompt.en).toContain("RFC 5545");
    expect(itineraryConversionPrompt["zh-CN"]).toContain("标准的 iCalendar");
  });
});
