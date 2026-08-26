import { parseChineseReminderText } from "./parse-chinese-reminder-text";
import { parseEnglishReminderText } from "./parse-english-reminder-text";
import type {
  ParseReminderTextResult,
  ReminderParseContext,
} from "./reminder-text-parser-contract";
import { localParts } from "./reminder-text-parser-shared";

export type {
  ParsedReminderText,
  ParseReminderTextResult,
  ReminderParseContext,
  ReminderParseErrorCode,
} from "./reminder-text-parser-contract";

export function parseReminderText(
  input: string,
  context: ReminderParseContext,
): ParseReminderTextResult {
  const text = input.replace(/\s+/g, " ").trim();
  if (text.length === 0) {
    return { ok: false, code: "EMPTY", message: "Type a reminder first." };
  }

  const nowInstant = new Date(context.now);
  const now = localParts(nowInstant, context.timeZone);
  if (now === null) {
    return {
      ok: false,
      code: "UNSUPPORTED",
      message: "Choose a valid time zone before parsing the reminder.",
    };
  }

  return /[\u3400-\u9fff]/u.test(text)
    ? parseChineseReminderText(text, nowInstant, now, context.timeZone)
    : parseEnglishReminderText(text, nowInstant, now, context.timeZone);
}
