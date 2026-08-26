import type { RecurrenceRule } from "./schedule";

export interface ReminderParseContext {
  readonly now: string;
  readonly timeZone: string;
  readonly locale?: "en" | "zh-CN";
}

export interface ParsedReminderText {
  readonly title: string;
  readonly localDate: string;
  readonly localTime: string;
  readonly timeZone: string;
  readonly recurrence: RecurrenceRule | null;
}

export type ReminderParseErrorCode =
  "EMPTY" | "TITLE_MISSING" | "DATE_MISSING" | "TIME_MISSING" | "UNSUPPORTED";

export type ParseReminderTextResult =
  | { readonly ok: true; readonly value: ParsedReminderText }
  | {
      readonly ok: false;
      readonly code: ReminderParseErrorCode;
      readonly message: string;
    };
