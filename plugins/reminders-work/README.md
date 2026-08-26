# Reminders.work plugin

Turn the plans already finalized in an AI conversation into a validated iCalendar file. The plugin preserves confirmed dates, timezones, locations, booking details, and preparation tasks without replanning them.

The shared `reminders-work-calendar` skill works in Codex and Claude Code. It creates a local `.ics` file, validates the calendar structure, and hands the result to [Reminders.work](https://reminders.work/import) for download or an authenticated live subscription link.

## Install in Codex

Add this repository as a plugin marketplace, then install `reminders-work` from the marketplace in Codex.

## Install in Claude Code

```text
/plugin marketplace add fulln/reminder-work
/plugin install reminders-work@reminders-work
```

Invoke `/reminders-work:calendar-link`, or ask Claude to turn a finalized plan into a calendar.

## Privacy

Calendar generation and validation happen locally. Calendar content is sent to Reminders.work only when the user explicitly imports it. Creating a hosted subscription requires a Reminders.work sign-in. See the [privacy policy](https://reminders.work/privacy).
