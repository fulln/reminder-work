export type IcsImportInputMode = "upload" | "ai" | "url";
export type AiWorkspaceStep = "input" | "parse";

export interface IcsImportInputSession {
  readonly inputMode: IcsImportInputMode;
  readonly aiStep: AiWorkspaceStep;
  readonly pastedIcsText: string;
  readonly tripDetails: string;
  readonly directSubscribeUrl: string;
  readonly sourceQueryUrl: string | null;
}

const emptyIcsImportInputSession = (): IcsImportInputSession => ({
  inputMode: "ai",
  aiStep: "input",
  pastedIcsText: "",
  tripDetails: "",
  directSubscribeUrl: "",
  sourceQueryUrl: null,
});

let inputSession = emptyIcsImportInputSession();

export function readIcsImportInputSession(): IcsImportInputSession {
  return inputSession;
}

export function saveIcsImportInputSession(
  nextSession: IcsImportInputSession,
): void {
  inputSession = nextSession;
}

export function clearIcsImportInputSession(): void {
  inputSession = emptyIcsImportInputSession();
}
