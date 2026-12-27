import { describe, expect, it } from "vitest";

import { getCapabilityFaqs } from "../../src/content/capability-faqs.server";
import { findCapabilityPreset } from "../../src/content/capability-presets";

describe("capability page SEO FAQ content", () => {
  it("keeps visible FAQ copy for opportunity pages", () => {
    const preset = findCapabilityPreset("online-reminder");
    expect(preset).toBeDefined();
    if (preset === undefined) {
      throw new Error("Expected online-reminder preset");
    }

    const faqs = getCapabilityFaqs(preset.id, "en");
    expect(faqs.length).toBeGreaterThan(0);
    expect(
      faqs.some((faq) =>
        faq.question.toLowerCase().includes("reminder website"),
      ),
    ).toBe(true);
    expect(faqs.some((faq) => faq.answer.toLowerCase().includes("free"))).toBe(
      true,
    );
  });
});
