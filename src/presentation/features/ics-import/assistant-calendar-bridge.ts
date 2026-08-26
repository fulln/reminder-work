const trustedAssistantOrigins = new Set([
  "https://chatgpt.com",
  "https://chat.openai.com",
  "https://claude.ai",
  "https://gemini.google.com",
  "https://chat.deepseek.com",
]);

export const assistantCalendarMessageType =
  "reminders-work:import-assistant-calendar";
export const assistantCalendarAcceptedType =
  "reminders-work:assistant-calendar-accepted";
export const assistantCalendarShareReadyType =
  "reminders-work:assistant-calendar-share-ready";
export const assistantCalendarShareFailedType =
  "reminders-work:assistant-calendar-share-failed";

export interface AssistantCalendarRequest {
  readonly content: string;
  readonly createShareLink: boolean;
  readonly requestId: string | null;
}

export function assistantCalendarRequestFromMessage(
  origin: string,
  data: unknown,
): AssistantCalendarRequest | null {
  if (!trustedAssistantOrigins.has(origin) || !isRecord(data)) return null;
  if (data.type !== assistantCalendarMessageType) return null;
  const content = data.ics;
  if (typeof content !== "string" || content.length > 1_000_000) return null;
  const trimmed = content.trim();
  if (
    !trimmed.startsWith("BEGIN:VCALENDAR") ||
    !trimmed.endsWith("END:VCALENDAR")
  )
    return null;

  const createShareLink = data.action === "create-share-link";
  const requestId =
    typeof data.requestId === "string" &&
    data.requestId.length > 0 &&
    data.requestId.length <= 100
      ? data.requestId
      : null;
  if (createShareLink && requestId === null) return null;

  return { content: trimmed, createShareLink, requestId };
}

export function calendarFromAssistantMessage(
  origin: string,
  data: unknown,
): string | null {
  return assistantCalendarRequestFromMessage(origin, data)?.content ?? null;
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null;
}
