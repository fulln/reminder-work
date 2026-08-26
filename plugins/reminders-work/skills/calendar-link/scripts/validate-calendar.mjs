#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const [, , inputPath] = process.argv;

if (!inputPath) {
  console.error("Usage: validate-calendar.mjs <calendar.ics>");
  process.exitCode = 2;
} else {
  const calendarPath = resolve(inputPath);
  const source = await readFile(calendarPath, "utf8").catch((error) => {
    console.error(`Unable to read ${calendarPath}: ${error.message}`);
    process.exitCode = 2;
    return null;
  });

  if (source !== null) {
    const normalized = source.replaceAll("\r\n", "\n").replaceAll("\r", "\n");
    const lines = normalized.split("\n");
    const errors = [];

    if (Buffer.byteLength(source, "utf8") > 1_000_000) {
      errors.push("calendar exceeds the 1 MB Reminders.work import limit");
    }
    if (lines[0] !== "BEGIN:VCALENDAR") {
      errors.push("first line must be BEGIN:VCALENDAR");
    }
    if (lines.findLast((line) => line.trim() !== "") !== "END:VCALENDAR") {
      errors.push("last non-empty line must be END:VCALENDAR");
    }
    for (const required of ["VERSION:2.0", "CALSCALE:GREGORIAN"]) {
      if (!lines.includes(required)) errors.push(`missing ${required}`);
    }
    if (!lines.some((line) => line.startsWith("PRODID:"))) {
      errors.push("missing PRODID");
    }
    if (normalized.includes("BEGIN:VALARM")) {
      errors.push("VALARM is not allowed; notifications must remain opt-in");
    }

    const components = [
      ...normalized.matchAll(/BEGIN:(VEVENT|VTODO)\n([\s\S]*?)\nEND:\1/g),
    ];
    if (components.length === 0) {
      errors.push("calendar must contain at least one VEVENT or VTODO");
    }

    components.forEach((match, index) => {
      const [kind, body] = [match[1], match[2]];
      const label = `${kind} #${String(index + 1)}`;
      for (const field of ["UID", "DTSTAMP", "SUMMARY"]) {
        if (!new RegExp(`^${field}(?:;[^:]*)?:`, "m").test(body)) {
          errors.push(`${label} is missing ${field}`);
        }
      }
      if (kind === "VEVENT" && !/^DTSTART(?:;[^:]*)?:/m.test(body)) {
        errors.push(`${label} is missing DTSTART`);
      }
      if (kind === "VTODO" && !/^(?:DTSTART|DUE)(?:;[^:]*)?:/m.test(body)) {
        errors.push(`${label} needs DTSTART or DUE`);
      }
    });

    if (errors.length > 0) {
      console.error(`Invalid iCalendar file: ${calendarPath}`);
      errors.forEach((error) => console.error(`- ${error}`));
      process.exitCode = 1;
    } else {
      const eventCount = components.filter(
        (match) => match[1] === "VEVENT",
      ).length;
      const taskCount = components.length - eventCount;
      console.log(
        `Valid iCalendar: ${String(eventCount)} event(s), ${String(taskCount)} task(s) — ${calendarPath}`,
      );
    }
  }
}
