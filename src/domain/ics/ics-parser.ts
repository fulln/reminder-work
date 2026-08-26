import type {
  IcsAlarm,
  IcsEvent,
  IcsTodo,
  ParsedIcsDocument,
} from "./ics-types";

type Mutable<T> = {
  -readonly [P in keyof T]?: T[P];
};

function unfoldLines(icsContent: string): string[] {
  // Normalize line breaks
  const normalized = icsContent.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const rawLines = normalized.split("\n");
  const unfolded: string[] = [];

  for (const line of rawLines) {
    if (line.length === 0) continue;
    if (line.startsWith(" ") || line.startsWith("\t")) {
      if (unfolded.length > 0) {
        const lastIdx = unfolded.length - 1;
        unfolded[lastIdx] = (unfolded[lastIdx] ?? "") + line.slice(1);
      } else {
        unfolded.push(line.slice(1));
      }
    } else {
      unfolded.push(line);
    }
  }

  return unfolded;
}

export function unescapeIcsText(value: string): string {
  return value
    .replace(/\\\\/g, "\\")
    .replace(/\\;/g, ";")
    .replace(/\\,/g, ",")
    .replace(/\\N/gi, "\n");
}

export function parseIcsDateTime(
  value: string,
  params: Record<string, string>,
): {
  readonly formatted: string;
  readonly isAllDay: boolean;
  readonly timeZone?: string;
} {
  const cleanVal = value.trim();
  const tzid = params.TZID?.replace(/^"|"$/g, "");

  // Date-only: YYYYMMDD
  if (/^\d{8}$/.test(cleanVal)) {
    const year = cleanVal.slice(0, 4);
    const month = cleanVal.slice(4, 6);
    const day = cleanVal.slice(6, 8);
    return {
      formatted: `${year}-${month}-${day}`,
      isAllDay: true,
      timeZone: tzid,
    };
  }

  // Date-Time: YYYYMMDDTHHMMSS or YYYYMMDDTHHMMSSZ
  const match = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/.exec(
    cleanVal,
  );
  if (match) {
    const [, y, m, d, hh, mm, ss, isUtc] = match;
    const formatted = `${y ?? ""}-${m ?? ""}-${d ?? ""}T${hh ?? ""}:${mm ?? ""}:${ss ?? ""}${isUtc ? "Z" : ""}`;
    return {
      formatted,
      isAllDay: false,
      timeZone: isUtc ? "UTC" : tzid,
    };
  }

  return {
    formatted: cleanVal,
    isAllDay: false,
    timeZone: tzid,
  };
}

export function parseTriggerMinutes(trigger: string): number | undefined {
  const clean = trigger.trim().toUpperCase();
  if (clean === "PT0M" || clean === "PT0S" || clean === "P0D") return 0;

  const match = /^-?P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(
    clean,
  );
  if (!match) return undefined;

  const days = parseInt(match[1] ?? "0", 10);
  const hours = parseInt(match[2] ?? "0", 10);
  const minutes = parseInt(match[3] ?? "0", 10);
  const seconds = parseInt(match[4] ?? "0", 10);

  const totalMinutes =
    days * 1440 + hours * 60 + minutes + Math.round(seconds / 60);
  return clean.startsWith("-") ? totalMinutes : -totalMinutes;
}

interface ParsedProperty {
  readonly name: string;
  readonly params: Record<string, string>;
  readonly value: string;
}

function parseProperty(line: string): ParsedProperty | null {
  const colonIndex = line.indexOf(":");
  if (colonIndex === -1) return null;

  const propHeader = line.slice(0, colonIndex);
  const value = line.slice(colonIndex + 1);

  const parts = propHeader.split(";");
  const name = parts[0]?.trim().toUpperCase() ?? "";
  const params: Record<string, string> = {};

  for (let i = 1; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    const eqIdx = part.indexOf("=");
    if (eqIdx !== -1) {
      const pKey = part.slice(0, eqIdx).trim().toUpperCase();
      const pVal = part.slice(eqIdx + 1).trim();
      params[pKey] = pVal;
    }
  }

  return { name, params, value };
}

export function parseIcs(icsContent: string): ParsedIcsDocument {
  const lines = unfoldLines(icsContent);

  let calendarName: string | undefined;
  let prodId: string | undefined;
  const events: IcsEvent[] = [];
  const todos: IcsTodo[] = [];

  let currentBlock: "NONE" | "VEVENT" | "VTODO" | "VALARM" = "NONE";
  let parentBlock: "NONE" | "VEVENT" | "VTODO" = "NONE";

  let eventData: Mutable<IcsEvent> = {};
  let todoData: Mutable<IcsTodo> = {};
  let alarms: IcsAlarm[] = [];
  let alarmData: Mutable<IcsAlarm> = {};
  let itemCount = 0;

  for (const line of lines) {
    const prop = parseProperty(line);
    if (!prop) continue;

    if (prop.name === "BEGIN") {
      const blockType = prop.value.trim().toUpperCase();
      if (blockType === "VEVENT") {
        currentBlock = "VEVENT";
        parentBlock = "VEVENT";
        eventData = {};
        alarms = [];
      } else if (blockType === "VTODO") {
        currentBlock = "VTODO";
        parentBlock = "VTODO";
        todoData = {};
        alarms = [];
      } else if (blockType === "VALARM") {
        currentBlock = "VALARM";
        alarmData = {};
      }
      continue;
    }

    if (prop.name === "END") {
      const blockType = prop.value.trim().toUpperCase();
      if (blockType === "VALARM") {
        if (alarmData.trigger) {
          alarms.push({
            trigger: alarmData.trigger,
            triggerMinutesBefore: parseTriggerMinutes(alarmData.trigger),
            action: alarmData.action ?? "DISPLAY",
            description: alarmData.description,
          });
        }
        currentBlock = parentBlock;
      } else if (blockType === "VEVENT") {
        itemCount++;
        const id =
          eventData.uid ?? `event-${String(itemCount)}-${String(Date.now())}`;
        events.push({
          id,
          uid: eventData.uid ?? id,
          summary: eventData.summary ?? "Untitled Event",
          description: eventData.description,
          location: eventData.location,
          startLocal:
            eventData.startLocal ?? new Date().toISOString().slice(0, 10),
          endLocal: eventData.endLocal,
          timeZone: eventData.timeZone,
          isAllDay: eventData.isAllDay ?? true,
          recurrenceRule: eventData.recurrenceRule,
          alarms: [...alarms],
          url: eventData.url,
          status: eventData.status,
        });
        currentBlock = "NONE";
        parentBlock = "NONE";
      } else if (blockType === "VTODO") {
        itemCount++;
        const id =
          todoData.uid ?? `todo-${String(itemCount)}-${String(Date.now())}`;
        todos.push({
          id,
          uid: todoData.uid ?? id,
          summary: todoData.summary ?? "Untitled Task",
          description: todoData.description,
          dueLocal: todoData.dueLocal,
          startLocal: todoData.startLocal,
          timeZone: todoData.timeZone,
          isAllDay: todoData.isAllDay ?? false,
          priority: todoData.priority,
          status: todoData.status ?? "NEEDS-ACTION",
          completedLocal: todoData.completedLocal,
          recurrenceRule: todoData.recurrenceRule,
          alarms: [...alarms],
          url: todoData.url,
        });
        currentBlock = "NONE";
        parentBlock = "NONE";
      }
      continue;
    }

    // Top-level properties
    if (currentBlock === "NONE") {
      if (prop.name === "X-WR-CALNAME" || prop.name === "NAME") {
        calendarName = unescapeIcsText(prop.value);
      } else if (prop.name === "PRODID") {
        prodId = unescapeIcsText(prop.value);
      }
    }

    // VEVENT properties
    else if (currentBlock === "VEVENT") {
      switch (prop.name) {
        case "UID":
          eventData.uid = prop.value.trim();
          break;
        case "SUMMARY":
          eventData.summary = unescapeIcsText(prop.value);
          break;
        case "DESCRIPTION":
          eventData.description = unescapeIcsText(prop.value);
          break;
        case "LOCATION":
          eventData.location = unescapeIcsText(prop.value);
          break;
        case "DTSTART": {
          const parsed = parseIcsDateTime(prop.value, prop.params);
          eventData.startLocal = parsed.formatted;
          eventData.isAllDay = parsed.isAllDay;
          if (parsed.timeZone) eventData.timeZone = parsed.timeZone;
          break;
        }
        case "DTEND": {
          const parsed = parseIcsDateTime(prop.value, prop.params);
          eventData.endLocal = parsed.formatted;
          break;
        }
        case "RRULE":
          eventData.recurrenceRule = prop.value.trim();
          break;
        case "URL":
          eventData.url = prop.value.trim();
          break;
        case "STATUS":
          eventData.status = prop.value.trim();
          break;
      }
    }

    // VTODO properties
    else if (currentBlock === "VTODO") {
      switch (prop.name) {
        case "UID":
          todoData.uid = prop.value.trim();
          break;
        case "SUMMARY":
          todoData.summary = unescapeIcsText(prop.value);
          break;
        case "DESCRIPTION":
          todoData.description = unescapeIcsText(prop.value);
          break;
        case "DUE": {
          const parsed = parseIcsDateTime(prop.value, prop.params);
          todoData.dueLocal = parsed.formatted;
          todoData.isAllDay = parsed.isAllDay;
          if (parsed.timeZone) todoData.timeZone = parsed.timeZone;
          break;
        }
        case "DTSTART": {
          const parsed = parseIcsDateTime(prop.value, prop.params);
          todoData.startLocal = parsed.formatted;
          if (parsed.timeZone && !todoData.timeZone) {
            todoData.timeZone = parsed.timeZone;
          }
          break;
        }
        case "COMPLETED": {
          const parsed = parseIcsDateTime(prop.value, prop.params);
          todoData.completedLocal = parsed.formatted;
          break;
        }
        case "PRIORITY":
          todoData.priority = parseInt(prop.value.trim(), 10) || 0;
          break;
        case "STATUS":
          todoData.status = prop.value.trim().toUpperCase();
          break;
        case "RRULE":
          todoData.recurrenceRule = prop.value.trim();
          break;
        case "URL":
          todoData.url = prop.value.trim();
          break;
      }
    }

    // VALARM properties
    else {
      switch (prop.name) {
        case "TRIGGER":
          alarmData.trigger = prop.value.trim();
          break;
        case "ACTION":
          alarmData.action = prop.value.trim().toUpperCase();
          break;
        case "DESCRIPTION":
          alarmData.description = unescapeIcsText(prop.value);
          break;
      }
    }
  }

  return {
    calendarName,
    prodId,
    events,
    todos,
    totalItemsCount: events.length + todos.length,
  };
}
