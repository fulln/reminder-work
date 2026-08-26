export interface IcsAlarm {
  readonly trigger: string;
  readonly triggerMinutesBefore?: number;
  readonly action: string;
  readonly description?: string;
}

export interface IcsEvent {
  readonly id: string;
  readonly uid: string;
  readonly summary: string;
  readonly description?: string;
  readonly location?: string;
  readonly startLocal: string;
  readonly endLocal?: string;
  readonly timeZone?: string;
  readonly isAllDay: boolean;
  readonly recurrenceRule?: string;
  readonly alarms: readonly IcsAlarm[];
  readonly url?: string;
  readonly status?: string;
}

export interface IcsTodo {
  readonly id: string;
  readonly uid: string;
  readonly summary: string;
  readonly description?: string;
  readonly dueLocal?: string;
  readonly startLocal?: string;
  readonly timeZone?: string;
  readonly isAllDay: boolean;
  readonly priority?: number; // 0 (undefined), 1 (high), 5 (medium), 9 (low)
  readonly status?: string; // NEEDS-ACTION, COMPLETED, IN-PROCESS, CANCELLED
  readonly completedLocal?: string;
  readonly recurrenceRule?: string;
  readonly alarms: readonly IcsAlarm[];
  readonly url?: string;
}

export interface ParsedIcsDocument {
  readonly calendarName?: string;
  readonly prodId?: string;
  readonly events: readonly IcsEvent[];
  readonly todos: readonly IcsTodo[];
  readonly totalItemsCount: number;
}
