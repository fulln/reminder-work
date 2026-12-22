import { z } from "zod";

export const blogLocaleSchema = z.enum(["en", "zh-CN"]);
export type BlogLocale = z.infer<typeof blogLocaleSchema>;

const localizedStringSchema = z.object({
  en: z.string().min(1),
  "zh-CN": z.string().min(1),
});

export type LocalizedString = z.infer<typeof localizedStringSchema>;

/**
 * ISO 3166-1 alpha-2 country codes. Japan (`JP`) is the first catalogued country;
 * add more codes to `blogCountries` as guides expand globally.
 */
export const blogCountryCodeSchema = z.string().regex(/^[A-Z]{2}$/);
export type BlogCountryCode = z.infer<typeof blogCountryCodeSchema>;

/**
 * Japan travel regions ordered south → north for browsing.
 */
export const japanRegionIdSchema = z.enum([
  "okinawa",
  "kyushu",
  "chugoku-shikoku",
  "kansai",
  "chubu-hokuriku",
  "kanto",
  "tohoku",
  "hokkaido",
]);
export type JapanRegionId = z.infer<typeof japanRegionIdSchema>;

export const blogRegionIdSchema = japanRegionIdSchema;
export type BlogRegionId = z.infer<typeof blogRegionIdSchema>;

export const NEW_YEAR_TRIP_DATE = "2027-01-01" as const;
export const NEW_YEAR_TRIP_TIME_ZONE = "Asia/Tokyo" as const;

const guideSectionSchema = z.object({
  heading: localizedStringSchema,
  body: localizedStringSchema,
  bullets: z.array(localizedStringSchema).min(1).max(8),
});

const itineraryDaySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  title: localizedStringSchema,
  summary: localizedStringSchema,
  stops: z.array(localizedStringSchema).min(1).max(8),
});

const calendarAlarmMinutesSchema = z
  .array(z.number().int().nonnegative())
  .max(4);

const calendarEventSchema = z.object({
  id: z.string().min(1),
  summary: localizedStringSchema,
  description: localizedStringSchema,
  location: localizedStringSchema.optional(),
  /** Local wall time without offset, e.g. 2027-01-01T09:00:00 */
  startLocal: z.string().min(8),
  endLocal: z.string().min(8).optional(),
  isAllDay: z.boolean(),
  alarmMinutesBefore: calendarAlarmMinutesSchema.optional(),
});

const calendarTodoSchema = z.object({
  id: z.string().min(1),
  summary: localizedStringSchema,
  description: localizedStringSchema,
  dueLocal: z.string().min(8),
  isAllDay: z.boolean(),
  priority: z.union([z.literal(1), z.literal(5), z.literal(9)]).optional(),
  alarmMinutesBefore: calendarAlarmMinutesSchema.optional(),
});

export const cityGuideSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .min(3)
    .max(80),
  countryCode: blogCountryCodeSchema,
  regionId: blogRegionIdSchema,
  prefecture: localizedStringSchema.optional(),
  city: localizedStringSchema,
  /**
   * South→north browse order within Japan. Leave gaps for future cities.
   */
  displayOrder: z.number().int().positive(),
  title: localizedStringSchema,
  summary: localizedStringSchema,
  metaDescription: localizedStringSchema,
  highlights: z.array(localizedStringSchema).min(2).max(8),
  bestSeason: localizedStringSchema,
  bookingWindow: localizedStringSchema,
  tripDuration: localizedStringSchema,
  sections: z.object({
    newYearTips: guideSectionSchema,
    bookingReminders: guideSectionSchema,
    itineraryTips: guideSectionSchema,
    pitfalls: guideSectionSchema,
  }),
  days: z.array(itineraryDaySchema).min(1).max(5),
  calendar: z.object({
    timeZone: z.literal(NEW_YEAR_TRIP_TIME_ZONE),
    anchorDate: z.literal(NEW_YEAR_TRIP_DATE),
    events: z.array(calendarEventSchema).min(1).max(12),
    todos: z.array(calendarTodoSchema).min(1).max(8),
  }),
  relatedSlugs: z.array(z.string().min(3)).max(6),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export type CityGuide = z.infer<typeof cityGuideSchema>;

export interface BlogCountryMeta {
  readonly code: BlogCountryCode;
  readonly name: LocalizedString;
  readonly displayOrder: number;
}

export interface BlogRegionMeta {
  readonly id: BlogRegionId;
  readonly countryCode: BlogCountryCode;
  readonly name: LocalizedString;
  readonly displayOrder: number;
}

export function localized(value: LocalizedString, locale: BlogLocale): string {
  return value[locale];
}
