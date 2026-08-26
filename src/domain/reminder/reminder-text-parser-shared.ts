import type { RecurrenceRule } from "./schedule";

export interface LocalDate {
  readonly year: number;
  readonly month: number;
  readonly day: number;
}

export interface LocalTime {
  readonly hour: number;
  readonly minute: number;
}

export interface LocalDateTime extends LocalDate, LocalTime {}

export interface TextSegment {
  readonly index: number;
  readonly length: number;
}

export interface ParsedTime {
  readonly value: LocalTime;
  readonly segment: TextSegment;
}

export interface ParsedSchedule {
  readonly localDate: LocalDate;
  readonly recurrence: RecurrenceRule | null;
  readonly segment: TextSegment;
}

export function segmentOf(match: RegExpExecArray): TextSegment {
  return { index: match.index, length: match[0].length };
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function formatDate(date: LocalDate): string {
  return `${String(date.year).padStart(4, "0")}-${pad(date.month)}-${pad(date.day)}`;
}

export function formatTime(time: LocalTime): string {
  return `${pad(time.hour)}:${pad(time.minute)}`;
}

function dateFromUtc(date: Date): LocalDate {
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

function toUtcDate(date: LocalDate): Date {
  return new Date(Date.UTC(date.year, date.month - 1, date.day));
}

export function addDays(date: LocalDate, days: number): LocalDate {
  const value = toUtcDate(date);
  value.setUTCDate(value.getUTCDate() + days);
  return dateFromUtc(value);
}

function addMonths(date: LocalDate, months: number): LocalDate {
  const absoluteMonth = date.year * 12 + (date.month - 1) + months;
  return {
    year: Math.floor(absoluteMonth / 12),
    month: (absoluteMonth % 12) + 1,
    day: date.day,
  };
}

function daysInMonth(date: Pick<LocalDate, "year" | "month">): number {
  return new Date(Date.UTC(date.year, date.month, 0)).getUTCDate();
}

export function weekdayOf(date: LocalDate): number {
  const day = toUtcDate(date).getUTCDay();
  return day === 0 ? 7 : day;
}

export function compareDate(left: LocalDate, right: LocalDate): number {
  return toUtcDate(left).getTime() - toUtcDate(right).getTime();
}

function compareDateTime(
  date: LocalDate,
  time: LocalTime,
  now: LocalDateTime,
): number {
  const dateDifference = compareDate(date, now);
  if (dateDifference !== 0) return dateDifference;
  return time.hour * 60 + time.minute - (now.hour * 60 + now.minute);
}

export function validDate(date: LocalDate): LocalDate | null {
  const roundTrip = dateFromUtc(toUtcDate(date));
  return roundTrip.year === date.year &&
    roundTrip.month === date.month &&
    roundTrip.day === date.day
    ? date
    : null;
}

export function localParts(
  instant: Date,
  timeZone: string,
): LocalDateTime | null {
  if (Number.isNaN(instant.getTime())) return null;
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(instant);
    const values = new Map(parts.map((part) => [part.type, part.value]));
    const result = {
      year: Number(values.get("year")),
      month: Number(values.get("month")),
      day: Number(values.get("day")),
      hour: Number(values.get("hour")),
      minute: Number(values.get("minute")),
    };
    return Object.values(result).every(Number.isInteger) ? result : null;
  } catch {
    return null;
  }
}

export function nextAllowedDate(
  now: LocalDateTime,
  time: LocalTime,
  weekdays: readonly number[],
): LocalDate {
  for (let offset = 0; offset <= 7; offset += 1) {
    const date = addDays(now, offset);
    if (
      weekdays.includes(weekdayOf(date)) &&
      compareDateTime(date, time, now) > 0
    ) {
      return date;
    }
  }
  throw new Error("No recurring date could be resolved.");
}

export function nextMonthlyDate(
  now: LocalDateTime,
  time: LocalTime,
  requestedDay: number,
): LocalDate {
  for (let offset = 0; offset < 14; offset += 1) {
    const month = addMonths(now, offset);
    const date = {
      year: month.year,
      month: month.month,
      day: Math.min(requestedDay, daysInMonth(month)),
    };
    if (compareDateTime(date, time, now) > 0) return date;
  }
  throw new Error("No monthly date could be resolved.");
}

export function removeSegments(
  text: string,
  segments: readonly TextSegment[],
): string {
  return [...segments]
    .sort((left, right) => right.index - left.index)
    .reduce(
      (value, segment) =>
        `${value.slice(0, segment.index)} ${value.slice(segment.index + segment.length)}`,
      text,
    );
}
