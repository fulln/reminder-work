import {
  formatDate,
  formatTime,
  localParts,
  nextAllowedDate,
} from "./reminder-text-parser-shared";

const ALL_WEEKDAYS = [1, 2, 3, 4, 5, 6, 7] as const;

function parsePreferredTime(
  preferredTime: string,
): { hour: number; minute: number } | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(preferredTime);
  if (match === null) return null;
  return {
    hour: Number(match[1]),
    minute: Number(match[2]),
  };
}

/**
 * Picks the next local date/time at or after `now` for a preferred clock time
 * (for example preset `09:00`). When that time has already passed today in the
 * given IANA zone, returns tomorrow at the preferred time.
 */
export function suggestUpcomingLocalSchedule(
  now: Date,
  timeZone: string,
  preferredTime = "09:00",
): { readonly localDate: string; readonly localTime: string } | null {
  const parts = localParts(now, timeZone);
  const preferred = parsePreferredTime(preferredTime);
  if (parts === null || preferred === null) return null;

  try {
    const localDate = nextAllowedDate(parts, preferred, ALL_WEEKDAYS);
    return {
      localDate: formatDate(localDate),
      localTime: formatTime(preferred),
    };
  } catch {
    return null;
  }
}
