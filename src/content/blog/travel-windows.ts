import { z } from "zod";

/**
 * Primary blog browse dimension: travel-time / holiday milestones.
 * City guides plug into a window; geography stays a secondary filter.
 */
export const travelWindowIdSchema = z.enum([
  "2027-new-year",
  "2027-lunar-new-year",
  "2027-cherry-blossom",
  "2027-autumn-foliage",
]);

export type TravelWindowId = z.infer<typeof travelWindowIdSchema>;

interface WindowCopy {
  readonly en: string;
  readonly "zh-CN": string;
}

export interface TravelWindowMeta {
  readonly id: TravelWindowId;
  /** Anchor / start date for the travel window (ISO date). */
  readonly date: string;
  readonly displayOrder: number;
  readonly name: WindowCopy;
  readonly shortLabel: WindowCopy;
  readonly description: WindowCopy;
}

export const travelWindows: readonly TravelWindowMeta[] = [
  {
    id: "2027-new-year",
    date: "2027-01-01",
    displayOrder: 10,
    name: {
      en: "New Year 2027",
      "zh-CN": "2027 元旦",
    },
    shortLabel: {
      en: "Jan 1, 2027",
      "zh-CN": "2027-01-01",
    },
    description: {
      en: "Hatsumode crowds, holiday transit, and three-day city itineraries anchored on New Year’s Day 2027.",
      "zh-CN": "围绕 2027 年元旦的初诣人潮、年假交通与三日城市行程。",
    },
  },
  {
    id: "2027-lunar-new-year",
    date: "2027-02-06",
    displayOrder: 20,
    name: {
      en: "Lunar New Year 2027",
      "zh-CN": "2027 春节",
    },
    shortLabel: {
      en: "Feb 6, 2027",
      "zh-CN": "2027-02-06",
    },
    description: {
      en: "Winter city breaks around Lunar New Year — destination guides will land here as dates firm up.",
      "zh-CN": "春节前后的冬季城市短途；目的地指南将随日期确定陆续上线。",
    },
  },
  {
    id: "2027-cherry-blossom",
    date: "2027-03-25",
    displayOrder: 30,
    name: {
      en: "Cherry Blossom 2027",
      "zh-CN": "2027 樱花季",
    },
    shortLabel: {
      en: "Late Mar 2027",
      "zh-CN": "2027 年 3 月末",
    },
    description: {
      en: "Peak sakura windows for hanami walks, night illuminations, and booking reminders before trains sell out.",
      "zh-CN": "樱花高峰赏花、夜樱点灯与车票售罄前提醒窗口。",
    },
  },
  {
    id: "2027-autumn-foliage",
    date: "2027-11-10",
    displayOrder: 40,
    name: {
      en: "Autumn Foliage 2027",
      "zh-CN": "2027 红叶季",
    },
    shortLabel: {
      en: "Mid Nov 2027",
      "zh-CN": "2027 年 11 月中",
    },
    description: {
      en: "Momiji season temple routes and highland foliage — city guides will nest under this window next.",
      "zh-CN": "红叶季寺院路线与高原秋色；城市指南将挂入此时间窗口。",
    },
  },
] as const;

export function findTravelWindow(
  id: TravelWindowId,
): TravelWindowMeta | undefined {
  return travelWindows.find((window) => window.id === id);
}

export function compareTravelWindows(
  left: TravelWindowMeta,
  right: TravelWindowMeta,
): number {
  return (
    left.displayOrder - right.displayOrder ||
    left.date.localeCompare(right.date)
  );
}
