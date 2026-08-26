import { describe, expect, it } from "vitest";

import {
  parseIcs,
  parseIcsDateTime,
  parseTriggerMinutes,
  unescapeIcsText,
} from "../../src/domain/ics/ics-parser";
import {
  generateEventsIcs,
  generateTodosIcs,
} from "../../src/domain/ics/ics-generator";
import {
  removeNotificationsFromItems,
  removeNotificationsFromIcs,
} from "../../src/presentation/features/ics-import/ics-notification-sanitizer";

describe("ICS Parser", () => {
  it("unescapes text properly", () => {
    expect(unescapeIcsText("Hello\\, World\\; test\\\\one\\Nnewline")).toBe(
      "Hello, World; test\\one\nnewline",
    );
  });

  it("parses trigger minutes correctly", () => {
    expect(parseTriggerMinutes("-PT15M")).toBe(15);
    expect(parseTriggerMinutes("-PT1H")).toBe(60);
    expect(parseTriggerMinutes("-PT1H30M")).toBe(90);
    expect(parseTriggerMinutes("-P1D")).toBe(1440);
    expect(parseTriggerMinutes("PT0M")).toBe(0);
  });

  it("parses date and datetime formats", () => {
    expect(parseIcsDateTime("20260820", {})).toEqual({
      formatted: "2026-08-20",
      isAllDay: true,
      timeZone: undefined,
    });

    expect(
      parseIcsDateTime("20260820T093000", { TZID: "Asia/Shanghai" }),
    ).toEqual({
      formatted: "2026-08-20T09:30:00",
      isAllDay: false,
      timeZone: "Asia/Shanghai",
    });

    expect(parseIcsDateTime("20260820T093000Z", {})).toEqual({
      formatted: "2026-08-20T09:30:00Z",
      isAllDay: false,
      timeZone: "UTC",
    });
  });

  it("parses sample ICS document with VEVENT and VTODO", () => {
    const sampleIcs = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Test Corp//EN",
      "X-WR-CALNAME:My Schedule",
      "BEGIN:VEVENT",
      "UID:evt-12345",
      "SUMMARY:Team Standup",
      "DESCRIPTION:Daily sync meeting\\nDiscuss blockers",
      "LOCATION:Room 402",
      "DTSTART;TZID=Asia/Shanghai:20260820T100000",
      "DTEND;TZID=Asia/Shanghai:20260820T103000",
      "RRULE:FREQ=DAILY;INTERVAL=1",
      "BEGIN:VALARM",
      "TRIGGER:-PT10M",
      "ACTION:DISPLAY",
      "DESCRIPTION:Meeting in 10 minutes",
      "END:VALARM",
      "END:VEVENT",
      "BEGIN:VTODO",
      "UID:todo-67890",
      "SUMMARY:Review PR and deploy",
      "DESCRIPTION:Check CI and merge",
      "DUE;TZID=Asia/Shanghai:20260820T180000",
      "PRIORITY:1",
      "STATUS:NEEDS-ACTION",
      "BEGIN:VALARM",
      "TRIGGER:-PT30M",
      "ACTION:DISPLAY",
      "END:VALARM",
      "END:VTODO",
      "END:VCALENDAR",
    ].join("\r\n");

    const parsed = parseIcs(sampleIcs);

    expect(parsed.calendarName).toBe("My Schedule");
    expect(parsed.events.length).toBe(1);
    expect(parsed.todos.length).toBe(1);
    expect(parsed.totalItemsCount).toBe(2);

    const event = parsed.events[0];
    expect(event?.summary).toBe("Team Standup");
    expect(event?.description).toBe("Daily sync meeting\nDiscuss blockers");
    expect(event?.location).toBe("Room 402");
    expect(event?.startLocal).toBe("2026-08-20T10:00:00");
    expect(event?.endLocal).toBe("2026-08-20T10:30:00");
    expect(event?.timeZone).toBe("Asia/Shanghai");
    expect(event?.alarms.length).toBe(1);
    expect(event?.alarms[0]?.triggerMinutesBefore).toBe(10);

    const todo = parsed.todos[0];
    expect(todo?.summary).toBe("Review PR and deploy");
    expect(todo?.dueLocal).toBe("2026-08-20T18:00:00");
    expect(todo?.priority).toBe(1);
    expect(todo?.status).toBe("NEEDS-ACTION");
    expect(todo?.alarms.length).toBe(1);
    expect(todo?.alarms[0]?.triggerMinutesBefore).toBe(30);
  });

  it("handles folded lines and special characters", () => {
    const foldedIcs = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      "UID:folded-1",
      "SUMMARY:Very long summary line that has been folded across multiple line",
      " s according to RFC 5545 specifications",
      "DESCRIPTION:Line 1\\nLine 2",
      "DTSTART:20260820T080000Z",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const parsed = parseIcs(foldedIcs);
    expect(parsed.events[0]?.summary).toBe(
      "Very long summary line that has been folded across multiple lines according to RFC 5545 specifications",
    );
  });

  it("generates valid filtered events and todos ICS", () => {
    const parsed = parseIcs(
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "BEGIN:VEVENT",
        "UID:evt-1",
        "SUMMARY:Sample Event",
        "DTSTART:20260820T090000Z",
        "END:VEVENT",
        "BEGIN:VTODO",
        "UID:todo-1",
        "SUMMARY:Sample Todo",
        "DUE:20260820T180000Z",
        "PRIORITY:1",
        "END:VTODO",
        "END:VCALENDAR",
      ].join("\r\n"),
    );

    const eventsIcs = generateEventsIcs(parsed.events, "Exported Events");
    expect(eventsIcs).toContain("BEGIN:VEVENT");
    expect(eventsIcs).toContain("SUMMARY:Sample Event");
    expect(eventsIcs).not.toContain("BEGIN:VTODO");

    const todosIcs = generateTodosIcs(parsed.todos, "Exported Tasks");
    expect(todosIcs).toContain("BEGIN:VTODO");
    expect(todosIcs).toContain("SUMMARY:Sample Todo");
    expect(todosIcs).toContain("PRIORITY:1");
    expect(todosIcs).not.toContain("BEGIN:VEVENT");
  });

  it("removes calendar alarms from exported items", () => {
    const parsed = parseIcs(
      "BEGIN:VCALENDAR\nBEGIN:VEVENT\nUID:trip-1\nSUMMARY:Airport transfer\nDTSTART:20260820T090000Z\nBEGIN:VALARM\nTRIGGER:-PT30M\nACTION:DISPLAY\nEND:VALARM\nEND:VEVENT\nEND:VCALENDAR",
    );

    const quiet = generateEventsIcs(
      removeNotificationsFromItems(parsed.events),
    );

    expect(quiet).not.toContain("BEGIN:VALARM");
  });

  it("removes alarms from a complete shared calendar without dropping tasks", () => {
    const shared = removeNotificationsFromIcs(
      "BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nUID:trip-1\r\nBEGIN:VALARM\r\nTRIGGER:-PT30M\r\nACTION:DISPLAY\r\nEND:VALARM\r\nEND:VEVENT\r\nBEGIN:VTODO\r\nUID:todo-1\r\nEND:VTODO\r\nEND:VCALENDAR",
    );

    expect(shared).not.toContain("BEGIN:VALARM");
    expect(shared).not.toContain("TRIGGER:-PT30M");
    expect(shared).toContain("BEGIN:VEVENT");
    expect(shared).toContain("BEGIN:VTODO");
    expect(shared).toContain("END:VCALENDAR");
  });

  it("stores and retrieves hosted ics feeds", async () => {
    const store = new Map<string, string>();
    const mockDb = {
      prepare: (query: string) => ({
        bind: (...args: unknown[]) => ({
          run: () => {
            if (query.includes("INSERT")) {
              store.set(String(args[0]), String(args[2]));
            }
            return Promise.resolve({});
          },
          first: () => {
            const id = String(args[0]);
            const content = store.get(id);
            return Promise.resolve(content ? { ics_content: content } : null);
          },
        }),
      }),
    };

    const { D1HostedIcsFeedStore } =
      await import("../../src/infrastructure/cloudflare/d1/hosted-ics-feed-store");
    const feedStore = new D1HostedIcsFeedStore(mockDb as unknown as D1Database);

    const feedId = await feedStore.create(
      "Test Feed",
      "BEGIN:VCALENDAR\r\nEND:VCALENDAR",
      "2026-08-20T00:00:00Z",
    );
    expect(feedId).toMatch(/^cal_/);

    const retrieved = await feedStore.get(feedId);
    expect(retrieved).toBe("BEGIN:VCALENDAR\r\nEND:VCALENDAR");

    const nonExistent = await feedStore.get("invalid_id");
    expect(nonExistent).toBeNull();
  });
});
