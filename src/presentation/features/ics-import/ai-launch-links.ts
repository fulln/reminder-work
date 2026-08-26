import type { AppLocale } from "../../i18n";

export type AiProvider = "chatgpt" | "claude" | "gemini" | "deepseek";

export const itineraryConversionPrompt: Readonly<Record<AppLocale, string>> = {
  "zh-CN": `请根据上方已经确认好的全部行程安排，为我整理并生成标准的 iCalendar (.ics) 格式纯代码：

【输出规范】：
1. 必须输出完整的 RFC 5545 iCalendar 标准纯文本代码（以 BEGIN:VCALENDAR 开头，END:VCALENDAR 结尾）；
2. 每个日程事件使用 BEGIN:VEVENT / END:VEVENT，包含 SUMMARY、DTSTART、DTEND、DESCRIPTION，周期重复日程使用 RRULE；
3. 每个待办事项使用 BEGIN:VTODO / END:VTODO，包含 SUMMARY、DUE、PRIORITY；
4. 时间格式请使用本地时间如 20260825T140000 或标准 UTC 格式；
5. 请直接输出完整代码块，不要添加多余解释。`,
  en: `Please convert the finalized trip details above into standard iCalendar (.ics) format:

[Output Requirements]:
1. Output valid and complete RFC 5545 iCalendar plain text beginning with BEGIN:VCALENDAR and ending with END:VCALENDAR;
2. Use BEGIN:VEVENT / END:VEVENT with SUMMARY, DTSTART, DTEND, DESCRIPTION, and RRULE when recurring;
3. Use BEGIN:VTODO / END:VTODO with SUMMARY, DUE, and PRIORITY for tasks;
4. Format timestamps as YYYYMMDDTHHMMSS, for example 20260825T140000, or valid UTC;
5. Output only the complete code block without conversational filler.`,
};

const providerConfig: Readonly<
  Record<
    AiProvider,
    { readonly baseUrl: string; readonly queryKey: string | null }
  >
> = {
  chatgpt: { baseUrl: "https://chatgpt.com/", queryKey: "q" },
  claude: { baseUrl: "https://claude.ai/new", queryKey: "q" },
  gemini: { baseUrl: "https://gemini.google.com/app", queryKey: "query" },
  deepseek: { baseUrl: "https://chat.deepseek.com/", queryKey: null },
};

const maximumPrefillUrlLength = 7_000;

export interface AssistantLaunch {
  readonly prefilled: boolean;
  readonly prompt: string;
  readonly url: string;
}

export function createAssistantLaunch(
  provider: AiProvider,
  tripDetails: string,
  locale: AppLocale,
): AssistantLaunch {
  const trimmedDetails = tripDetails.trim();
  const prompt =
    locale === "zh-CN"
      ? `以下是已经确认好的行程内容：\n\n${trimmedDetails}\n\n---\n\n${itineraryConversionPrompt[locale]}`
      : `Here are the finalized trip details:\n\n${trimmedDetails}\n\n---\n\n${itineraryConversionPrompt[locale]}`;
  const config = providerConfig[provider];
  if (config.queryKey === null) {
    return { prefilled: false, prompt, url: config.baseUrl };
  }
  const url = new URL(config.baseUrl);
  url.searchParams.set(config.queryKey, prompt);
  const prefilledUrl = url.toString();

  return prefilledUrl.length <= maximumPrefillUrlLength
    ? { prefilled: true, prompt, url: prefilledUrl }
    : { prefilled: false, prompt, url: config.baseUrl };
}
