import { generateCalendarIcs } from "../../../domain/ics/ics-generator";
import type {
  IcsAlarm,
  IcsEvent,
  IcsTodo,
} from "../../../domain/ics/ics-types";
import {
  localized,
  type BlogLocale,
  type CityGuide,
} from "../../../content/blog/types";

function alarmsFromMinutes(
  minutes: readonly number[] | undefined,
  description: string,
): readonly IcsAlarm[] {
  if (minutes === undefined || minutes.length === 0) {
    return [{ trigger: "-PT30M", action: "DISPLAY", description }];
  }
  return minutes.map((value) => ({
    trigger: value === 0 ? "PT0M" : `-PT${String(value)}M`,
    action: "DISPLAY",
    description,
  }));
}

export function cityGuideToIcs(guide: CityGuide, locale: BlogLocale): string {
  const timeZone = guide.calendar.timeZone;
  const events: IcsEvent[] = guide.calendar.events.map((event) => {
    const summary = localized(event.summary, locale);
    return {
      id: `${guide.slug}-${event.id}`,
      uid: `${guide.slug}-${event.id}@reminders.work`,
      summary,
      description: localized(event.description, locale),
      location: event.location ? localized(event.location, locale) : undefined,
      startLocal: event.startLocal,
      endLocal: event.endLocal,
      timeZone: event.isAllDay ? undefined : timeZone,
      isAllDay: event.isAllDay,
      alarms: alarmsFromMinutes(event.alarmMinutesBefore, summary),
      url: `https://reminders.work/${locale === "zh-CN" ? "zh/" : ""}blog/${guide.slug}`,
    };
  });

  const todos: IcsTodo[] = guide.calendar.todos.map((todo) => {
    const summary = localized(todo.summary, locale);
    return {
      id: `${guide.slug}-${todo.id}`,
      uid: `${guide.slug}-${todo.id}@reminders.work`,
      summary,
      description: localized(todo.description, locale),
      dueLocal: todo.dueLocal,
      timeZone: todo.isAllDay ? undefined : timeZone,
      isAllDay: todo.isAllDay,
      priority: todo.priority,
      status: "NEEDS-ACTION",
      alarms: alarmsFromMinutes(todo.alarmMinutesBefore, summary),
      url: `https://reminders.work/${locale === "zh-CN" ? "zh/" : ""}blog/${guide.slug}`,
    };
  });

  const calendarName =
    locale === "zh-CN"
      ? `${localized(guide.city, locale)} · 2027元旦行程`
      : `${localized(guide.city, locale)} · New Year 2027`;

  return generateCalendarIcs({ events, todos, calendarName });
}
