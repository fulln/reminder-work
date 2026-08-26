import { describe, expect, it } from "vitest";

import { capabilityPresets } from "../../src/content/capability-presets";
import { bilingualMeta, localeFromPathname } from "../../src/presentation/i18n";

describe("public route metadata", () => {
  it("provides unique titles, descriptions, canonical paths, and hreflang peers", () => {
    for (const locale of ["en", "zh-CN"] as const) {
      const records = capabilityPresets.map((preset) => preset.content[locale]);
      expect(new Set(records.map((record) => record.title)).size).toBe(6);
      expect(new Set(records.map((record) => record.description)).size).toBe(6);
    }
    for (const preset of capabilityPresets) {
      expect(preset.slug).toMatch(/-reminder$/);
      expect(preset.content.en.hreflang).toBe(preset.content["zh-CN"].hreflang);
    }
  });

  it("recognizes both the Chinese root and nested Chinese routes", () => {
    expect(localeFromPathname("/zh")).toBe("zh-CN");
    expect(localeFromPathname("/zh/about")).toBe("zh-CN");
    expect(localeFromPathname("/about")).toBe("en");
  });

  it("emits locale-specific canonical and reciprocal hreflang links", () => {
    const records = bilingualMeta({
      locale: "zh-CN",
      title: { en: "About", "zh-CN": "关于" },
      description: { en: "About us", "zh-CN": "关于我们" },
      englishPath: "/about",
      chinesePath: "/zh/about",
    });

    expect(records).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: "https://reminders.work/zh/about",
    });
    expect(records).toContainEqual({
      tagName: "link",
      rel: "alternate",
      hrefLang: "en",
      href: "https://reminders.work/about",
    });
    expect(records).toContainEqual({
      property: "og:locale",
      content: "zh_CN",
    });
  });
});
