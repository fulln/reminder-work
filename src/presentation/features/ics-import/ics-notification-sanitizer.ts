import type { IcsEvent, IcsTodo } from "../../../domain/ics/ics-types";

export function removeNotificationsFromItems<T extends IcsEvent | IcsTodo>(
  items: readonly T[],
): readonly T[] {
  return items.map((item) => ({ ...item, alarms: [] }));
}

export function removeNotificationsFromIcs(content: string): string {
  const newline = content.includes("\r\n") ? "\r\n" : "\n";
  const lines = content.split(/\r?\n/u);
  const output: string[] = [];
  let alarmDepth = 0;

  for (const line of lines) {
    if (line.trim() === "BEGIN:VALARM") {
      alarmDepth += 1;
      continue;
    }
    if (line.trim() === "END:VALARM") {
      alarmDepth = Math.max(0, alarmDepth - 1);
      continue;
    }
    if (alarmDepth === 0) output.push(line);
  }

  return output.join(newline);
}
