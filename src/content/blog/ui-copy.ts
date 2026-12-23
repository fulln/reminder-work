import type { BlogLocale } from "./types";

export const blogUiCopy = {
  en: {
    indexEyebrow: "Travel-time trip guides",
    indexHeading:
      "Browse Japan by holiday windows, then add the trip to Apple Calendar",
    indexLede:
      "City guides grouped by travel time — New Year, Lunar New Year, sakura, and foliage — with practical itineraries, booking reminder windows, and a live Reminders.work calendar link.",
    indexTitle: "Japan Travel Guides by Season — Reminders.work Blog",
    indexDescription:
      "Browse Japan city guides by holiday and travel windows (New Year 2027 and upcoming seasons) with one-tap Apple Calendar links from Reminders.work.",
    filterAllCountries: "All countries",
    filterAllRegions: "All regions",
    filterCountryLabel: "Country",
    filterRegionLabel: "Region",
    filterWindowLabel: "Travel window",
    timelineLabel: "Holiday timeline",
    upcomingWindow: "Guides coming soon",
    upcomingWindowBody:
      "Destination guides for this travel window will appear here. Region filters still apply once cities publish.",
    emptyFiltered:
      "No city guides match this filter yet. Try another region or clear the geographic filter.",
    metaCountry: "Country",
    metaRegion: "Region",
    metaWindow: "Travel window",
    metaPrefecture: "Prefecture / area",
    metaCity: "City",
    metaSeason: "Best season",
    metaBooking: "Booking / reminder window",
    metaDuration: "Suggested trip length",
    highlightsHeading: "Featured stops",
    daysHeading: "Trip itinerary timeline",
    bookingTimelineHeading: "Pre-trip booking reminders",
    relatedHeading: "Nearby city guides",
    appleCtaHeading: "Add this trip to Apple Calendar / Reminders",
    appleCtaBody:
      "One tap opens the Reminders.work-generated calendar for this city’s itinerary days and booking reminders (Asia/Tokyo).",
    appleCtaPrimary: "Add to Apple Calendar / Reminders for Jan 1, 2027",
    appleCtaDownload: "Download .ics file",
    photoCreditLabel: "Photo",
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
    indexEyebrow: "按出行时间整理的行程指南",
    indexHeading: "按节假日节点浏览日本城市，一键加入 Apple 日历",
    indexLede:
      "以元旦、春节、樱花季、红叶季等出行时间窗口组织城市指南，含实用行程、购票提醒，以及 Reminders.work 生成的 Apple 日历/提醒链接。",
    indexTitle: "按出行季节浏览日本旅游指南 — Reminders.work 博客",
    indexDescription:
      "按节假日与出行时间窗口浏览日本城市指南（含 2027 元旦与后续季节），并提供 Reminders.work 一键 Apple 日历链接。",
    filterAllCountries: "全部国家",
    filterAllRegions: "全部地区",
    filterCountryLabel: "国家",
    filterRegionLabel: "地区",
    filterWindowLabel: "出行时间",
    timelineLabel: "节假日时间线",
    upcomingWindow: "指南即将上线",
    upcomingWindowBody:
      "该出行窗口的目的地指南将显示在这里；城市发布后仍可按地区筛选。",
    emptyFiltered: "当前筛选暂无城市指南。可换一个地区或清除地理筛选再试。",
    metaCountry: "国家",
    metaRegion: "地区",
    metaWindow: "出行时间",
    metaPrefecture: "都道府县 / 区域",
    metaCity: "城市",
    metaSeason: "最佳季节",
    metaBooking: "购票 / 提醒窗口",
    metaDuration: "建议行程天数",
    highlightsHeading: "重点景点",
    daysHeading: "行程时间线",
    bookingTimelineHeading: "出发前购票提醒",
    relatedHeading: "相邻城市指南",
    appleCtaHeading: "一键添加到 Apple 日历/提醒",
    appleCtaBody:
      "点击即可打开 Reminders.work 为这座城市生成的行程日与购票提醒日历（Asia/Tokyo）。",
    appleCtaPrimary: "一键添加到 Apple 日历/提醒（2027年元旦）",
    appleCtaDownload: "下载 .ics 文件",
    photoCreditLabel: "图片",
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
