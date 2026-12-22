import type { BlogLocale } from "../../../content/blog/types";

export function cityCalendarPath(slug: string, locale: BlogLocale): string {
  return locale === "zh-CN"
    ? `/zh/blog/${slug}/calendar.ics`
    : `/blog/${slug}/calendar.ics`;
}
