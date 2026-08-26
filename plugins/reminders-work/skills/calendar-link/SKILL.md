---
name: reminders-work-calendar
description: Turn finalized plans, itineraries, meetings, deadlines, or preparation tasks into a validated iCalendar file and a Reminders.work import handoff. Use only after the user asks to export or add settled plans to a calendar; do not use to replan an itinerary.
---

# Reminders.work Calendar

Create a faithful calendar artifact from decisions that are already settled. Never invent a date, time, location, booking reference, attendee, or timezone. If a missing value prevents a usable calendar entry, ask only for that value; otherwise preserve the available precision.

## Produce the calendar

1. Extract confirmed events and preparation tasks from the conversation or files the user placed in scope. Exclude rejected options, tentative ideas, and superseded details.
2. Write `reminders-work.ics` in the current workspace unless the user chooses another path.
3. Generate RFC 5545 iCalendar content with:
   - `VERSION:2.0`, `CALSCALE:GREGORIAN`, and `PRODID:-//Reminders.work//Calendar Link//EN`.
   - One `VEVENT` per scheduled event and one `VTODO` per actionable preparation item.
   - A unique `UID`, UTC `DTSTAMP`, escaped text values, and `SUMMARY` for every component.
   - `DTSTART` plus `DTEND` or `DURATION` for timed events. Use `VALUE=DATE` for genuinely all-day events.
   - An IANA `TZID` when the source establishes a local timezone; preserve UTC when the source uses UTC.
   - `LOCATION`, `DESCRIPTION`, URLs, addresses, booking references, and notes only when the source supplies them.
   - No `VALARM`. Reminders.work keeps imported notification settings off unless the user enables them later.
4. Preserve the chronological order of the source plan. Do not silently resolve conflicts or move items.

## Validate and hand off

Run the bundled validator using its absolute path as resolved from this skill directory:

```bash
node <skill-directory>/scripts/validate-calendar.mjs <calendar-file>
```

Fix validation errors before presenting the result. Then provide:

- the local `.ics` path;
- a concise count of events and tasks;
- the import page: `https://reminders.work/import` (or `https://reminders.work/zh/import` for Chinese users).

Creating a live subscription requires the user to sign in to Reminders.work. Do not upload calendar content, authenticate, or create a hosted link unless the user explicitly asks and the active environment provides an authorized authenticated path. If it does, use the import page and return the resulting Reminders.work URL; otherwise leave the validated file local and explain the one remaining import step.

Treat itinerary, attendee, and booking details as private. Do not send them anywhere other than Reminders.work, and only after explicit authorization.
