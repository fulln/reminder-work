import type { ParseReminderTextResult } from "./reminder-text-parser-contract";
import {
  addDays,
  formatDate,
  formatTime,
  localParts,
  nextAllowedDate,
  nextMonthlyDate,
  removeSegments,
  segmentOf,
  validDate,
  weekdayOf,
  type LocalDateTime,
  type LocalTime,
  type ParsedSchedule,
  type ParsedTime,
  type TextSegment,
} from "./reminder-text-parser-shared";

const chineseDigitValues: Readonly<Record<string, number>> = {
  零: 0,
  〇: 0,
  一: 1,
  二: 2,
  两: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  七: 7,
  八: 8,
  九: 9,
};

function parseChineseNumber(value: string): number | null {
  if (/^\d+$/.test(value)) return Number(value);
  if (value === "十") return 10;
  const tenIndex = value.indexOf("十");
  if (tenIndex >= 0) {
    const tens = tenIndex === 0 ? 1 : chineseDigitValues[value[0] ?? ""];
    const ones =
      tenIndex === value.length - 1
        ? 0
        : chineseDigitValues[value[tenIndex + 1] ?? ""];
    return tens === undefined || ones === undefined ? null : tens * 10 + ones;
  }
  const digits = (value.match(/./gu) ?? []).map(
    (digit) => chineseDigitValues[digit],
  );
  return digits.some((digit) => digit === undefined)
    ? null
    : Number(digits.join(""));
}

function chineseTime(text: string): ParsedTime | null {
  const match =
    /(?:(凌晨|早上|上午|中午|下午|晚上)\s*)?([0-9零〇一二三四五六七八九十两]{1,3})\s*(?:点|时|[:：])\s*(半|[0-9零〇一二三四五六七八九十两]{1,3})?\s*分?/u.exec(
      text,
    );
  if (match === null) return null;
  let hour = parseChineseNumber(match[2] ?? "");
  const minute = match[3] === "半" ? 30 : parseChineseNumber(match[3] ?? "0");
  if (hour === null || minute === null || minute > 59) return null;
  const period = match[1];
  if (
    (period === "下午" || period === "晚上" || period === "中午") &&
    hour < 12
  ) {
    hour += 12;
  }
  if (period === "凌晨" && hour === 12) hour = 0;
  if (hour > 23) return null;
  return { value: { hour, minute }, segment: segmentOf(match) };
}

function chineseWeekday(value: string): number {
  return "一二三四五六日天".indexOf(value) + 1;
}

function chineseSchedule(
  text: string,
  now: LocalDateTime,
  time: LocalTime,
): ParsedSchedule | null {
  const weekdays = /每(?:个)?工作日/u.exec(text);
  if (weekdays !== null) {
    const days = [1, 2, 3, 4, 5] as const;
    return {
      localDate: nextAllowedDate(now, time, days),
      recurrence: { kind: "weekly", interval: 1, weekdays: days },
      segment: segmentOf(weekdays),
    };
  }

  const daily = /每天/u.exec(text);
  if (daily !== null) {
    return {
      localDate: nextAllowedDate(now, time, [1, 2, 3, 4, 5, 6, 7]),
      recurrence: { kind: "daily", interval: 1 },
      segment: segmentOf(daily),
    };
  }

  const weekly = /每周([一二三四五六日天])/u.exec(text);
  if (weekly !== null) {
    const weekday = chineseWeekday(weekly[1] ?? "一");
    return {
      localDate: nextAllowedDate(now, time, [weekday]),
      recurrence: { kind: "weekly", interval: 1, weekdays: [weekday] },
      segment: segmentOf(weekly),
    };
  }

  const monthly = /每月([0-9零〇一二三四五六七八九十两]{1,3})[日号]/u.exec(
    text,
  );
  if (monthly !== null) {
    const dayOfMonth = parseChineseNumber(monthly[1] ?? "");
    if (dayOfMonth !== null && dayOfMonth >= 1 && dayOfMonth <= 31) {
      return {
        localDate: nextMonthlyDate(now, time, dayOfMonth),
        recurrence: {
          kind: "monthly",
          interval: 1,
          dayOfMonth,
          monthEndPolicy: "last-day",
        },
        segment: segmentOf(monthly),
      };
    }
  }

  const relativeDay = /(后天|明天|今天)/u.exec(text);
  if (relativeDay !== null) {
    const days =
      relativeDay[1] === "今天" ? 0 : relativeDay[1] === "明天" ? 1 : 2;
    return {
      localDate: addDays(now, days),
      recurrence: null,
      segment: segmentOf(relativeDay),
    };
  }

  const nextWeekday = /下周([一二三四五六日天])/u.exec(text);
  if (nextWeekday !== null) {
    const weekday = chineseWeekday(nextWeekday[1] ?? "一");
    const difference = (weekday - weekdayOf(now) + 7) % 7 || 7;
    return {
      localDate: addDays(now, difference),
      recurrence: null,
      segment: segmentOf(nextWeekday),
    };
  }

  const chineseDate = /(\d{4})年(\d{1,2})月(\d{1,2})[日号]/u.exec(text);
  if (chineseDate !== null) {
    const date = validDate({
      year: Number(chineseDate[1]),
      month: Number(chineseDate[2]),
      day: Number(chineseDate[3]),
    });
    if (date !== null) {
      return {
        localDate: date,
        recurrence: null,
        segment: segmentOf(chineseDate),
      };
    }
  }

  const isoDate = /(\d{4})-(\d{2})-(\d{2})/u.exec(text);
  if (isoDate === null) return null;
  const date = validDate({
    year: Number(isoDate[1]),
    month: Number(isoDate[2]),
    day: Number(isoDate[3]),
  });
  return date === null
    ? null
    : { localDate: date, recurrence: null, segment: segmentOf(isoDate) };
}

function chineseTitle(text: string, segments: readonly TextSegment[]): string {
  return removeSegments(text, segments)
    .replace(/[，。；：、！？,.!?:;\s]+/g, " ")
    .trim()
    .replace(/^(?:请)?(?:提醒我|提醒一下我|帮我记得|记得)\s*/u, "")
    .replace(/\s*(?:提醒我|提醒一下我)$/u, "")
    .trim();
}

export function parseChineseReminderText(
  text: string,
  nowInstant: Date,
  now: LocalDateTime,
  timeZone: string,
): ParseReminderTextResult {
  const duration =
    /([0-9零〇一二三四五六七八九十两]{1,4})\s*(分钟|小时|天|周)后/u.exec(text);
  if (duration !== null) {
    const amount = parseChineseNumber(duration[1] ?? "");
    if (amount !== null && amount > 0) {
      const unit = duration[2];
      const dateTime =
        unit === "分钟" || unit === "小时"
          ? localParts(
              new Date(
                nowInstant.getTime() +
                  amount * (unit === "分钟" ? 60_000 : 3_600_000),
              ),
              timeZone,
            )
          : {
              ...addDays(now, amount * (unit === "周" ? 7 : 1)),
              hour: now.hour,
              minute: now.minute,
            };
      const title = chineseTitle(text, [segmentOf(duration)]);
      if (dateTime !== null && title !== "") {
        return {
          ok: true,
          value: {
            title,
            localDate: formatDate(dateTime),
            localTime: formatTime(dateTime),
            timeZone,
            recurrence: null,
          },
        };
      }
    }
  }

  const time = chineseTime(text);
  if (time === null) {
    return {
      ok: false,
      code: "TIME_MISSING",
      message: "请补充时间，例如“明天上午 9 点”。",
    };
  }
  const schedule = chineseSchedule(text, now, time.value);
  if (schedule === null) {
    return {
      ok: false,
      code: "DATE_MISSING",
      message: "请补充日期，例如“明天”或“下周一”。",
    };
  }
  const title = chineseTitle(text, [time.segment, schedule.segment]);
  if (title === "") {
    return {
      ok: false,
      code: "TITLE_MISSING",
      message: "请补充需要提醒的事项。",
    };
  }
  return {
    ok: true,
    value: {
      title,
      localDate: formatDate(schedule.localDate),
      localTime: formatTime(time.value),
      timeZone,
      recurrence: schedule.recurrence,
    },
  };
}
