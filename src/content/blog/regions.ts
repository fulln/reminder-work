import type { BlogCountryMeta, BlogRegionMeta } from "./types";

export const blogCountries: readonly BlogCountryMeta[] = [
  {
    code: "JP",
    name: { en: "Japan", "zh-CN": "日本" },
    displayOrder: 1,
  },
] as const;

/**
 * Japan regions in south → north display order. Attractions inherit this
 * ordering via `regionId` + per-guide `displayOrder`.
 */
export const blogRegions: readonly BlogRegionMeta[] = [
  {
    id: "okinawa",
    countryCode: "JP",
    name: { en: "Okinawa", "zh-CN": "冲绳" },
    displayOrder: 10,
  },
  {
    id: "kyushu",
    countryCode: "JP",
    name: { en: "Kyushu", "zh-CN": "九州" },
    displayOrder: 20,
  },
  {
    id: "chugoku-shikoku",
    countryCode: "JP",
    name: { en: "Chugoku & Shikoku", "zh-CN": "中国·四国" },
    displayOrder: 30,
  },
  {
    id: "kansai",
    countryCode: "JP",
    name: { en: "Kansai", "zh-CN": "关西" },
    displayOrder: 40,
  },
  {
    id: "chubu-hokuriku",
    countryCode: "JP",
    name: { en: "Chubu & Hokuriku", "zh-CN": "中部·北陆" },
    displayOrder: 50,
  },
  {
    id: "kanto",
    countryCode: "JP",
    name: { en: "Kanto", "zh-CN": "关东" },
    displayOrder: 60,
  },
  {
    id: "tohoku",
    countryCode: "JP",
    name: { en: "Tohoku", "zh-CN": "东北" },
    displayOrder: 70,
  },
  {
    id: "hokkaido",
    countryCode: "JP",
    name: { en: "Hokkaido", "zh-CN": "北海道" },
    displayOrder: 80,
  },
] as const;

export function findBlogCountry(code: string): BlogCountryMeta | undefined {
  return blogCountries.find((country) => country.code === code);
}

export function findBlogRegion(id: string): BlogRegionMeta | undefined {
  return blogRegions.find((region) => region.id === id);
}

export function regionsForCountry(
  countryCode: BlogCountryMeta["code"],
): readonly BlogRegionMeta[] {
  return blogRegions
    .filter((region) => region.countryCode === countryCode)
    .slice()
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
