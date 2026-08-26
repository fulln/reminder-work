import { z } from "zod";
import type {
  IcsEvent,
  IcsTodo,
  ParsedIcsDocument,
} from "../../domain/ics/ics-types";

export const icsImportInputSchema = z.object({
  icsText: z.string().min(1, "ICS content is required"),
});

export type IcsImportInput = z.infer<typeof icsImportInputSchema>;

export type { IcsEvent, IcsTodo, ParsedIcsDocument };
