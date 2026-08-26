import { describe, expect, it } from "vitest";

import {
  assistantCalendarMessageType,
  assistantCalendarRequestFromMessage,
  calendarFromAssistantMessage,
} from "../../src/presentation/features/ics-import/assistant-calendar-bridge";

const calendar = "BEGIN:VCALENDAR\nVERSION:2.0\nEND:VCALENDAR";

describe("assistant calendar bridge", () => {
  it.each([
    "https://chatgpt.com",
    "https://chat.openai.com",
    "https://claude.ai",
    "https://gemini.google.com",
    "https://chat.deepseek.com",
  ])("accepts a valid calendar from %s", (origin) => {
    expect(
      calendarFromAssistantMessage(origin, {
        type: assistantCalendarMessageType,
        ics: calendar,
      }),
    ).toBe(calendar);
  });

  it("rejects unknown origins, malformed messages, and oversized payloads", () => {
    expect(
      calendarFromAssistantMessage("https://evil.example", {
        type: assistantCalendarMessageType,
        ics: calendar,
      }),
    ).toBeNull();
    expect(
      calendarFromAssistantMessage("https://chatgpt.com", {
        type: "other",
        ics: calendar,
      }),
    ).toBeNull();
    expect(
      calendarFromAssistantMessage("https://chatgpt.com", {
        type: assistantCalendarMessageType,
        ics: `BEGIN:VCALENDAR${" ".repeat(1_000_000)}END:VCALENDAR`,
      }),
    ).toBeNull();
  });

  it("accepts a correlated request to create a share link", () => {
    expect(
      assistantCalendarRequestFromMessage("https://chatgpt.com", {
        type: assistantCalendarMessageType,
        action: "create-share-link",
        requestId: "request-1",
        ics: calendar,
      }),
    ).toEqual({
      content: calendar,
      createShareLink: true,
      requestId: "request-1",
    });
  });

  it("rejects an uncorrelated share-link request", () => {
    expect(
      assistantCalendarRequestFromMessage("https://chatgpt.com", {
        type: assistantCalendarMessageType,
        action: "create-share-link",
        ics: calendar,
      }),
    ).toBeNull();
  });
});
