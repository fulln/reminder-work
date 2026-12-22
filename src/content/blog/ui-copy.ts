import type { BlogLocale } from "./types";

export const blogUiCopy = {
  en: {
    indexEyebrow: "Japan city trip guides",
    indexHeading:
      "Plan New Year’s city trips, then add them to Apple Calendar in one tap",
    indexLede:
      "South-to-north Japan city guides with practical 2027 New Year itineraries, booking reminder windows, and a live Reminders.work calendar link for Apple Calendar and Reminders.",
    indexTitle: "Japan City Travel Guides — Reminders.work Blog",
    indexDescription:
      "Browse Japan city guides from Okinawa to Hokkaido with New Year’s Day 2027 itineraries and one-tap Apple Calendar links from Reminders.work.",
    filterAllCountries: "All countries",
    filterAllRegions: "All regions",
    filterCountryLabel: "Country",
    filterRegionLabel: "Region",
    emptyFiltered:
      "No city guides match this filter yet. Try another region along the Japan south-to-north route.",
    metaCountry: "Country",
    metaRegion: "Region",
    metaPrefecture: "Prefecture / area",
    metaCity: "City",
    metaSeason: "Best season",
    metaBooking: "Booking / reminder window",
    metaDuration: "Suggested trip length",
    highlightsHeading: "Featured stops",
    daysHeading: "New Year’s Day 2027 itinerary",
    relatedHeading: "Nearby city guides",
    appleCtaHeading: "Add this trip to Apple Calendar / Reminders",
    appleCtaBody:
      "One tap opens the Reminders.work-generated calendar for this city’s New Year’s Day 2027 itinerary and booking reminders (Asia/Tokyo).",
    appleCtaPrimary: "Add to Apple Calendar / Reminders for Jan 1, 2027",
    appleCtaDownload: "Download .ics file",
    ctaHeading: "Need a custom shareable trip calendar?",
    ctaBody:
      "When your own dates settle, import or build the itinerary on Reminders.work and share one calendar link with everyone traveling.",
    ctaPrimary: "Open calendar sync",
    ctaSecondary: "Create a reminder",
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    updatedLabel: "Updated",
    readGuide: "Read city guide",
  },
  "zh-CN": {
    indexEyebrow: "日本城市行程指南",
    indexHeading: "规划元旦城市行程，一键加入 Apple 日历与提醒",
    indexLede:
      "由南至北的日本城市指南，含 2027 元旦实用行程、购票提醒窗口，以及 Reminders.work 生成的 Apple 日历/提醒一键链接。",
    indexTitle: "日本城市旅游指南 — Reminders.work 博客",
    indexDescription:
      "浏览从冲绳到北海道的日本城市指南，含 2027 年元旦行程，以及 Reminders.work 提供的一键 Apple 日历链接。",
    filterAllCountries: "全部国家",
    filterAllRegions: "全部地区",
    filterCountryLabel: "国家",
    filterRegionLabel: "地区",
    emptyFiltered: "当前筛选暂无城市指南。可换一个日本由南至北的地区再试。",
    metaCountry: "国家",
    metaRegion: "地区",
    metaPrefecture: "都道府县 / 区域",
    metaCity: "城市",
    metaSeason: "最佳季节",
    metaBooking: "购票 / 提醒窗口",
    metaDuration: "建议行程天数",
    highlightsHeading: "重点景点",
    daysHeading: "2027 年元旦行程",
    relatedHeading: "相邻城市指南",
    appleCtaHeading: "一键添加到 Apple 日历/提醒",
    appleCtaBody:
      "点击即可打开 Reminders.work 为这座城市生成的 2027 元旦行程与购票提醒日历（Asia/Tokyo）。",
    appleCtaPrimary: "一键添加到 Apple 日历/提醒（2027年元旦）",
    appleCtaDownload: "下载 .ics 文件",
    ctaHeading: "需要自定义可共享行程日历？",
    ctaBody:
      "当你自己的日期确定后，可在 Reminders.work 导入或整理行程，生成一条同行人都能订阅的日历链接。",
    ctaPrimary: "打开日历同步",
    ctaSecondary: "创建提醒",
    breadcrumbHome: "首页",
    breadcrumbBlog: "博客",
    updatedLabel: "更新于",
    readGuide: "阅读城市指南",
  },
} as const;

export type BlogUiCopy = (typeof blogUiCopy)[BlogLocale];

export function formatGuideCount(locale: BlogLocale, count: number): string {
  if (locale === "zh-CN") return `${String(count)} 座城市指南`;
  return count === 1 ? "1 city guide" : `${String(count)} city guides`;
}
