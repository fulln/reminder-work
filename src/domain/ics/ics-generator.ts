import type { IcsEvent, IcsTodo } from "./ics-types";

const encoder = new TextEncoder();

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r\n|\r|\n/gu, "\\n");
}

function foldLine(line: string): string {
  if (encoder.encode(line).byteLength <= 75) return line;

  const chunks: string[] = [];
  let current = "";
  for (const character of line) {
    if (encoder.encode(current + character).byteLength > 75) {
      chunks.push(current);
      current = ` ${character}`;
    } else {
      current += character;
    }
  }
  if (current !== "") chunks.push(current);
  return chunks.join("\r\n");
}

function formatIcsDateTime(
  dateTimeStr: string,
  isAllDay: boolean,
  timeZone?: string,
): string {
  const clean = dateTimeStr.replace(/[-:]/g, "");
  if (isAllDay) {
    const datePart = clean.slice(0, 8);
    return `VALUE=DATE:${datePart}`;
  }
  if (clean.endsWith("Z")) {
    return clean;
  }
  if (timeZone) {
    return `TZID=${timeZone}:${clean}`;
  }
  return clean;
}

function formatUtcNow(): string {
  return new Date()
    .toISOString()
    .replace(/[-:]/gu, "")
    .replace(/\.\d{3}Z$/u, "Z");
}

function appendEventLines(lines: string[], event: IcsEvent, now: string): void {
  lines.push("BEGIN:VEVENT");
  lines.push(`UID:${event.uid || `${event.id}@reminders.work`}`);
  lines.push(`DTSTAMP:${now}`);
  lines.push(`SUMMARY:${escapeIcsText(event.summary)}`);
  if (event.description) {
    lines.push(`DESCRIPTION:${escapeIcsText(event.description)}`);
  }
  if (event.location) {
    lines.push(`LOCATION:${escapeIcsText(event.location)}`);
  }

  const dtStartParam = formatIcsDateTime(
    event.startLocal,
    event.isAllDay,
    event.timeZone,
  );
  lines.push(
    dtStartParam.includes("=")
      ? `DTSTART;${dtStartParam}`
      : `DTSTART:${dtStartParam}`,
  );

  if (event.endLocal) {
    const dtEndParam = formatIcsDateTime(
      event.endLocal,
      event.isAllDay,
      event.timeZone,
    );
    lines.push(
      dtEndParam.includes("=") ? `DTEND;${dtEndParam}` : `DTEND:${dtEndParam}`,
    );
  }

  if (event.recurrenceRule) {
    lines.push(`RRULE:${event.recurrenceRule}`);
  }
  if (event.url) {
    lines.push(`URL:${event.url}`);
  }

  for (const alarm of event.alarms) {
    lines.push("BEGIN:VALARM");
    lines.push(`TRIGGER:${alarm.trigger}`);
    lines.push(`ACTION:${alarm.action}`);
    lines.push(
      `DESCRIPTION:${escapeIcsText(alarm.description ?? event.summary)}`,
    );
    lines.push("END:VALARM");
  }

  lines.push("END:VEVENT");
}

function appendTodoLines(lines: string[], todo: IcsTodo, now: string): void {
  lines.push("BEGIN:VTODO");
  lines.push(`UID:${todo.uid || `${todo.id}@reminders.work`}`);
  lines.push(`DTSTAMP:${now}`);
  lines.push(`SUMMARY:${escapeIcsText(todo.summary)}`);
  if (todo.description) {
    lines.push(`DESCRIPTION:${escapeIcsText(todo.description)}`);
  }

  if (todo.dueLocal) {
    const dueParam = formatIcsDateTime(
      todo.dueLocal,
      todo.isAllDay,
      todo.timeZone,
    );
    lines.push(dueParam.includes("=") ? `DUE;${dueParam}` : `DUE:${dueParam}`);
  }

  if (todo.startLocal) {
    const startParam = formatIcsDateTime(
      todo.startLocal,
      todo.isAllDay,
      todo.timeZone,
    );
    lines.push(
      startParam.includes("=")
        ? `DTSTART;${startParam}`
        : `DTSTART:${startParam}`,
    );
  }

  if (todo.priority !== undefined && todo.priority > 0) {
    lines.push(`PRIORITY:${String(todo.priority)}`);
  }

  if (todo.status) {
    lines.push(`STATUS:${todo.status}`);
  }

  if (todo.recurrenceRule) {
    lines.push(`RRULE:${todo.recurrenceRule}`);
  }

  if (todo.url) {
    lines.push(`URL:${todo.url}`);
  }

  for (const alarm of todo.alarms) {
    lines.push("BEGIN:VALARM");
    lines.push(`TRIGGER:${alarm.trigger}`);
    lines.push(`ACTION:${alarm.action}`);
    lines.push(
      `DESCRIPTION:${escapeIcsText(alarm.description ?? todo.summary)}`,
    );
    lines.push("END:VALARM");
  }

  lines.push("END:VTODO");
}

function calendarShell(calendarName: string): string[] {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "PRODID:-//Reminders.work//ICS Importer//EN",
    `X-WR-CALNAME:${escapeIcsText(calendarName)}`,
  ];
}

export function generateEventsIcs(
  events: readonly IcsEvent[],
  calendarName = "Imported Events",
): string {
  const now = formatUtcNow();
  const lines = calendarShell(calendarName);
  for (const event of events) appendEventLines(lines, event, now);
  lines.push("END:VCALENDAR");
  return `${lines.map(foldLine).join("\r\n")}\r\n`;
}

/**
 * Build one publishable calendar that can carry itinerary VEVENT items and
 * reminder VTODO items together—used by import downloads and blog city feeds.
 */
export function generateCalendarIcs({
  events = [],
  todos = [],
  calendarName = "Reminders.work",
}: {
  readonly events?: readonly IcsEvent[];
  readonly todos?: readonly IcsTodo[];
  readonly calendarName?: string;
}): string {
  const now = formatUtcNow();
  const lines = calendarShell(calendarName);
  for (const event of events) appendEventLines(lines, event, now);
  for (const todo of todos) appendTodoLines(lines, todo, now);
  lines.push("END:VCALENDAR");
  return `${lines.map(foldLine).join("\r\n")}\r\n`;
}

export function generateTodosIcs(
  todos: readonly IcsTodo[],
  calendarName = "Imported Reminders",
): string {
  const now = formatUtcNow();
  const lines = calendarShell(calendarName);
  for (const todo of todos) appendTodoLines(lines, todo, now);
  lines.push("END:VCALENDAR");
  return `${lines.map(foldLine).join("\r\n")}\r\n`;
}
