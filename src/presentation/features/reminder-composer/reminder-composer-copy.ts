import type { CapabilityPreset } from "../../../content/capability-presets";
import type { ReminderParseErrorCode } from "../../../domain/reminder/parse-reminder-text";
import type { RecurrenceRule } from "../../../domain/reminder/schedule";
import type { AppLocale } from "../../i18n";

const englishWeekdays = [
  "",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

const chineseWeekdays = [
  "",
  "周一",
  "周二",
  "周三",
  "周四",
  "周五",
  "周六",
  "周日",
] as const;

const chinesePresetExampleTitles: Readonly<
  Record<CapabilityPreset["id"], string>
> = {
  online: "复核季度计划",
  email: "发送项目状态更新",
  recurring: "提交每周报告",
  meeting: "准备客户会议",
  deadline: "提交申报材料",
  "follow-up": "跟进方案反馈",
};

const chineseFieldErrors: Readonly<Record<string, string>> = {
  title: "请输入简短、清晰的提醒事项。",
  localDate: "请选择有效的提醒日期。",
  localTime: "请选择有效的提醒时间。",
  timeZone: "请选择有效的时区。",
  recipientEmail: "请输入有效的电子邮箱地址。",
  pushSubscription: "请重新启用浏览器通知。",
  destinationIds: "请检查所选投递渠道。",
};

const chineseParseErrors: Readonly<Record<ReminderParseErrorCode, string>> = {
  EMPTY: "请先输入提醒内容。",
  TITLE_MISSING: "请补充需要提醒的事项。",
  DATE_MISSING: "请补充日期，例如“明天”或“下周一”。",
  TIME_MISSING: "请补充时间，例如“明天上午 9 点”。",
  UNSUPPORTED: "请使用明确的日期和时间，或改用手动设置。",
};

export function presetExampleTitle(
  preset: CapabilityPreset | undefined,
  locale: AppLocale,
): string | undefined {
  if (preset === undefined) return undefined;
  return locale === "zh-CN"
    ? chinesePresetExampleTitles[preset.id]
    : preset.exampleTitle;
}

export function fieldErrorText(
  name: string,
  errors: readonly string[],
  locale: AppLocale,
): string {
  return locale === "zh-CN"
    ? (chineseFieldErrors[name] ?? "请检查此字段后重试。")
    : errors.join(" ");
}

export function parseErrorText(
  code: ReminderParseErrorCode,
  englishMessage: string,
  locale: AppLocale,
): string {
  return locale === "zh-CN" ? chineseParseErrors[code] : englishMessage;
}

export function recurrenceLabel(
  recurrence: RecurrenceRule | null,
  locale: AppLocale,
): string {
  const isZh = locale === "zh-CN";
  if (recurrence === null) return isZh ? "不重复" : "Does not repeat";
  if (recurrence.kind === "daily") return isZh ? "每天" : "Every day";
  if (recurrence.kind === "monthly") {
    return isZh
      ? `每月 ${String(recurrence.dayOfMonth)} 日`
      : `Every month on day ${String(recurrence.dayOfMonth)}`;
  }
  if (recurrence.weekdays.length === 5) {
    return isZh ? "每个工作日" : "Every weekday";
  }

  const weekday = recurrence.weekdays[0];
  if (weekday === undefined) return isZh ? "每周" : "Every week";
  return isZh
    ? `每${chineseWeekdays[weekday] ?? "周"}`
    : `Every ${englishWeekdays[weekday] ?? "week"}`;
}
