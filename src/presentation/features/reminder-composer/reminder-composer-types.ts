import type { CalendarExportData } from "../../../application/contracts/calendar-export";
import type { CreateReminderAccepted } from "../../../application/use-cases/create-reminder";
import type { ReviewedReminder } from "../../../application/use-cases/review-reminder";

export type ComposerActionData =
  | {
      readonly stage: "editing";
      readonly values: Readonly<Record<string, string>>;
    }
  | {
      readonly stage: "input-error";
      readonly fields: Readonly<Record<string, readonly string[]>>;
      readonly values: Readonly<Record<string, string>>;
    }
  | {
      readonly stage: "review";
      readonly reminder: ReviewedReminder;
      readonly securityError?: readonly string[];
    }
  | {
      readonly stage: "create-error";
      readonly message: string;
      readonly fields?: Readonly<Record<string, readonly string[]>>;
      readonly values: Readonly<Record<string, string>>;
    }
  | {
      readonly stage: "created";
      readonly result: Extract<
        CreateReminderAccepted,
        { readonly state: "active" }
      >;
      readonly calendar?: CalendarExportData;
    };

export type CreatedComposerActionData = Extract<
  ComposerActionData,
  { readonly stage: "created" }
>;

export type ReviewComposerActionData = Extract<
  ComposerActionData,
  { readonly stage: "review" }
>;
