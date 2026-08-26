import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const validator = resolve(
  "plugins/reminders-work/skills/calendar-link/scripts/validate-calendar.mjs",
);

const validCalendar = `BEGIN:VCALENDAR\r
VERSION:2.0\r
CALSCALE:GREGORIAN\r
PRODID:-//Reminders.work//Calendar Link//EN\r
BEGIN:VEVENT\r
UID:trip-1@reminders.work\r
DTSTAMP:20260826T000000Z\r
DTSTART:20260901T090000Z\r
DTEND:20260901T100000Z\r
SUMMARY:Confirmed departure\r
END:VEVENT\r
END:VCALENDAR\r
`;

async function withCalendar(source, callback) {
  const directory = await mkdtemp(join(tmpdir(), "reminders-work-plugin-"));
  const path = join(directory, "calendar.ics");
  try {
    await writeFile(path, source);
    return callback(path);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

test("accepts a complete event calendar", async () => {
  await withCalendar(validCalendar, (path) => {
    const result = spawnSync(process.execPath, [validator, path], {
      encoding: "utf8",
    });
    assert.equal(result.status, 0);
    assert.match(result.stdout, /Valid iCalendar: 1 event\(s\), 0 task\(s\)/);
  });
});

test("rejects alarms and incomplete components", async () => {
  const invalidCalendar = validCalendar
    .replace("DTSTART:20260901T090000Z\r\n", "")
    .replace("END:VEVENT", "BEGIN:VALARM\r\nEND:VALARM\r\nEND:VEVENT");

  await withCalendar(invalidCalendar, (path) => {
    const result = spawnSync(process.execPath, [validator, path], {
      encoding: "utf8",
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /VALARM is not allowed/);
    assert.match(result.stderr, /VEVENT #1 is missing DTSTART/);
  });
});
