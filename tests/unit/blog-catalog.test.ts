import { describe, expect, it } from "vitest";

import {
  cityGuides,
  compareCityGuides,
  findCityGuide,
  groupCityGuidesByTravelWindow,
  listCityGuides,
  travelWindows,
} from "../../src/content/blog/catalog";
import { blogRegions } from "../../src/content/blog/regions";
import {
  NEW_YEAR_TRIP_DATE,
  NEW_YEAR_TRIP_TIME_ZONE,
  cityGuideSchema,
} from "../../src/content/blog/types";
import { cityGuideToIcs } from "../../src/presentation/features/blog/city-calendar.server";
import { toWebcalUrl } from "../../src/presentation/features/ics-import/ics-subscription-links";

const expectedSouthToNorth = [
  "naha-okinawa",
  "kagoshima-yakushima",
  "fukuoka",
  "hiroshima",
  "osaka",
  "kyoto",
  "kanazawa-shirakawa-go",
  "kawaguchiko-fuji",
  "tokyo",
  "sendai-yamagata",
  "hakodate",
  "sapporo-otaru",
] as const;

describe("blog city catalog", () => {
  it("validates twelve Japan city guides with photos", () => {
    expect(cityGuides).toHaveLength(12);
    expect(
      cityGuides.every((guide) => cityGuideSchema.safeParse(guide).success),
    ).toBe(true);
    expect(new Set(cityGuides.map((guide) => guide.slug)).size).toBe(12);
    for (const guide of cityGuides) {
      expect(guide.travelWindowId).toBe("2027-new-year");
      expect(guide.photos.cover.src).toContain(`/images/blog/${guide.slug}/`);
      expect(guide.photos.hero.width).toBeGreaterThan(0);
      expect(guide.photos.scenic.src).toMatch(/\.webp$/);
    }
  });

  it("orders Japan cities south to north within the New Year window", () => {
    const ordered = listCityGuides({
      countryCode: "JP",
      travelWindowId: "2027-new-year",
    });
    expect(ordered.map((guide) => guide.slug)).toEqual([
      ...expectedSouthToNorth,
    ]);
    expect(
      [...ordered].sort(compareCityGuides).map((guide) => guide.slug),
    ).toEqual(ordered.map((guide) => guide.slug));

    const okinawaOrder = blogRegions.find(
      (region) => region.id === "okinawa",
    )?.displayOrder;
    const hokkaidoOrder = blogRegions.find(
      (region) => region.id === "hokkaido",
    )?.displayOrder;
    expect(okinawaOrder).toBeLessThan(hokkaidoOrder ?? 0);
  });

  it("exposes the holiday timeline with upcoming empty windows", () => {
    expect(travelWindows.map((window) => window.id)).toEqual([
      "2027-new-year",
      "2027-lunar-new-year",
      "2027-cherry-blossom",
      "2027-autumn-foliage",
    ]);
    const groups = groupCityGuidesByTravelWindow({ countryCode: "JP" });
    expect(groups).toHaveLength(4);
    expect(groups[0]?.window.id).toBe("2027-new-year");
    expect(groups[0]?.guides).toHaveLength(12);
    expect(groups[1]?.guides).toHaveLength(0);
    expect(groups[2]?.guides).toHaveLength(0);
    expect(groups[3]?.guides).toHaveLength(0);
  });

  it("anchors every calendar on New Year’s Day 2027 in Asia/Tokyo", () => {
    for (const guide of cityGuides) {
      expect(guide.calendar.anchorDate).toBe(NEW_YEAR_TRIP_DATE);
      expect(guide.calendar.timeZone).toBe(NEW_YEAR_TRIP_TIME_ZONE);
      expect(guide.days[0]?.date).toBe(NEW_YEAR_TRIP_DATE);
      expect(guide.calendar.events.length).toBeGreaterThan(0);
      expect(guide.calendar.todos.length).toBeGreaterThan(0);
    }
  });

  it("builds ICS and Apple webcal links with the native helpers", () => {
    const tokyo = findCityGuide("tokyo");
    expect(tokyo).toBeDefined();
    if (tokyo === undefined) return;

    const ics = cityGuideToIcs(tokyo, "en");
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("BEGIN:VEVENT");
    expect(ics).toContain("BEGIN:VTODO");
    expect(ics).toContain("TZID=Asia/Tokyo");
    expect(ics).toContain("20270101");

    const webcal = toWebcalUrl(
      "https://reminders.work/blog/tokyo/calendar.ics",
    );
    expect(webcal).toBe("webcal://reminders.work/blog/tokyo/calendar.ics");
  });

  it("filters by region", () => {
    expect(listCityGuides({ regionId: "kansai" }).map((g) => g.slug)).toEqual([
      "osaka",
      "kyoto",
    ]);
    expect(listCityGuides({ regionId: "hokkaido" })).toHaveLength(2);
  });
});
