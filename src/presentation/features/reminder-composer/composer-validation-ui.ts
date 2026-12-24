export type ComposerFieldErrors = Readonly<Record<string, readonly string[]>>;

export function visibleComposerFieldErrors(
  serverFields: ComposerFieldErrors | undefined,
  options: {
    readonly clearedFields: ReadonlySet<string>;
    readonly pushReady: boolean;
  },
): ComposerFieldErrors {
  if (serverFields === undefined) return {};
  const visible: Record<string, readonly string[]> = {};
  for (const [name, messages] of Object.entries(serverFields)) {
    if (messages.length === 0) continue;
    if (options.clearedFields.has(name)) continue;
    if (name === "pushSubscription" && options.pushReady) continue;
    visible[name] = messages;
  }
  return visible;
}

export function shouldShowComposerErrorSummary(options: {
  readonly stage: string | undefined;
  readonly visibleFieldErrors: ComposerFieldErrors;
  readonly formMessage?: string;
  readonly serverFieldCount: number;
}): boolean {
  if (Object.keys(options.visibleFieldErrors).length > 0) return true;
  if (options.stage !== "create-error") return false;
  if (options.serverFieldCount > 0) return false;
  return (options.formMessage ?? "").trim() !== "";
}

export function composerErrorSummaryDetail(options: {
  readonly stage: "input-error" | "create-error";
  readonly visibleFieldErrors: ComposerFieldErrors;
  readonly formMessage?: string;
  readonly locale: "en" | "zh-CN";
}): string {
  const isZh = options.locale === "zh-CN";
  if (Object.keys(options.visibleFieldErrors).length > 0) {
    return isZh
      ? "每个高亮字段都说明了需要修改的内容。"
      : "Each highlighted field explains what to change.";
  }
  if (options.stage === "create-error") {
    const message = (options.formMessage ?? "").trim();
    if (message !== "") {
      return isZh ? "暂时无法创建提醒，请检查信息后重试。" : message;
    }
  }
  return isZh
    ? "请检查提醒详情后重试。"
    : "Check the reminder details and try again.";
}

export const COMPOSER_INLINE_ERROR_FIELDS = [
  "title",
  "localDate",
  "localTime",
  "timeZone",
  "recipientEmail",
  "pushSubscription",
  "destinationIds",
  "deliveryMode",
  "turnstileToken",
] as const;

export type ComposerInlineErrorField =
  (typeof COMPOSER_INLINE_ERROR_FIELDS)[number];

export function unmappedComposerFieldErrors(
  visibleFieldErrors: ComposerFieldErrors,
): readonly string[] {
  const messages: string[] = [];
  for (const [name, fieldMessages] of Object.entries(visibleFieldErrors)) {
    if ((COMPOSER_INLINE_ERROR_FIELDS as readonly string[]).includes(name)) {
      continue;
    }
    messages.push(...fieldMessages);
  }
  return messages;
}
