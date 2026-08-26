import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type MouseEvent,
} from "react";
import { useLocation } from "react-router";

import type { AppLocale } from "../../i18n";
import {
  assistantCalendarAcceptedType,
  assistantCalendarRequestFromMessage,
} from "./assistant-calendar-bridge";
import {
  createAssistantLaunch,
  itineraryConversionPrompt,
  type AiProvider,
  type AssistantLaunch,
} from "./ai-launch-links";
import {
  readIcsImportInputSession,
  saveIcsImportInputSession,
  type AiWorkspaceStep,
  type IcsImportInputMode,
} from "./ics-import-input-session";
import styles from "./IcsImporter.module.css";
import { toGoogleCalendarUrl, toWebcalUrl } from "./ics-subscription-links";

export interface AssistantCalendarDelivery {
  readonly createShareLink: boolean;
  readonly origin: string;
  readonly requestId: string | null;
  readonly source: Window;
}

const aiProviders = ["chatgpt", "claude", "gemini", "deepseek"] as const;

const aiProviderNames: Readonly<Record<AiProvider, string>> = {
  chatgpt: "ChatGPT",
  claude: "Claude",
  gemini: "Gemini",
  deepseek: "DeepSeek",
};

function sampleIcs(isZh: boolean): string {
  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Reminders.work//AI Calendar Assistant//EN
X-WR-CALNAME:${isZh ? "东京周末同行行程" : "Tokyo Weekend Itinerary"}
BEGIN:VEVENT
UID:sample-evt-001@reminders.work
SUMMARY:${isZh ? "抵达东京并前往酒店" : "Arrive in Tokyo and transfer to hotel"}
DTSTART:20260825T100000
DTEND:20260825T110000
RRULE:FREQ=WEEKLY;BYDAY=MO
DESCRIPTION:${isZh ? "同行人集合后一起前往酒店办理入住" : "Meet the group and travel to the hotel for check-in"}
END:VEVENT
BEGIN:VEVENT
UID:sample-evt-002@reminders.work
SUMMARY:${isZh ? "浅草集合与晚餐" : "Asakusa meet-up and dinner"}
DTSTART:20260826T143000
DTEND:20260826T153000
DESCRIPTION:${isZh ? "雷门集合，步行游览后前往预订餐厅" : "Meet at Kaminarimon, walk around, then head to dinner"}
END:VEVENT
BEGIN:VTODO
UID:sample-todo-001@reminders.work
SUMMARY:${isZh ? "确认护照、交通卡与酒店凭证" : "Check passport, transit card, and hotel voucher"}
DUE:20260901T180000
PRIORITY:1
DESCRIPTION:${isZh ? "出发前完成同行准备清单" : "Complete the shared pre-departure checklist"}
END:VTODO
END:VCALENDAR`;
}

function UploadIcon({ size = 16 }: { readonly size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={size === 36 ? "1.75" : "2"}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color: "var(--color-signal)" }}
      aria-hidden="true"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4M19 17v4M3 5h4M17 19h4" />
    </svg>
  );
}

function LinkIcon({
  className,
  size = 16,
}: {
  readonly className?: string;
  readonly size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <path d="M8 13h8M8 17h8" />
    </svg>
  );
}

function readFile(file: File, onContent: (content: string) => void): void {
  const reader = new FileReader();
  reader.onload = (event) => {
    onContent(
      typeof event.target?.result === "string" ? event.target.result : "",
    );
  };
  reader.readAsText(file);
}

export function IcsImportInputStudio({
  locale,
  onParseContent,
  showToast,
}: {
  readonly locale: AppLocale;
  readonly onParseContent: (
    content: string,
    delivery?: AssistantCalendarDelivery,
  ) => void;
  readonly showToast: (message: string) => void;
}) {
  const isZh = locale === "zh-CN";
  const location = useLocation();
  const fileInputId = useId();
  const tripDetailsInputId = useId();
  const aiInputTabId = useId();
  const aiInputPanelId = useId();
  const aiParseTabId = useId();
  const aiParsePanelId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [initialSession] = useState(readIcsImportInputSession);
  const sourceQueryUrlRef = useRef(initialSession.sourceQueryUrl);
  const [inputMode, setInputMode] = useState<IcsImportInputMode>(
    () => initialSession.inputMode,
  );
  const [aiStep, setAiStep] = useState<AiWorkspaceStep>(
    () => initialSession.aiStep,
  );
  const [pastedIcsText, setPastedIcsText] = useState(
    () => initialSession.pastedIcsText,
  );
  const [tripDetails, setTripDetails] = useState(
    () => initialSession.tripDetails,
  );
  const [directSubscribeUrl, setDirectSubscribeUrl] = useState(
    () => initialSession.directSubscribeUrl,
  );
  const [isDragOver, setIsDragOver] = useState(false);

  useLayoutEffect(() => {
    saveIcsImportInputSession({
      inputMode,
      aiStep,
      pastedIcsText,
      tripDetails,
      directSubscribeUrl,
      sourceQueryUrl: sourceQueryUrlRef.current,
    });
  }, [aiStep, directSubscribeUrl, inputMode, pastedIcsText, tripDetails]);

  useEffect(() => {
    const url = new URLSearchParams(location.search).get("url");
    if (url === null || url === sourceQueryUrlRef.current) return;
    sourceQueryUrlRef.current = url;
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      setInputMode("url");
      setDirectSubscribeUrl(url);
    });
    return () => {
      active = false;
    };
  }, [location.search]);

  useEffect(() => {
    const receiveCalendar = (event: MessageEvent<unknown>) => {
      if (event.source !== window.opener) return;
      const request = assistantCalendarRequestFromMessage(
        event.origin,
        event.data,
      );
      if (request === null || event.source === null) return;
      const source = event.source as Window;
      onParseContent(request.content, {
        createShareLink: request.createShareLink,
        origin: event.origin,
        requestId: request.requestId,
        source,
      });
      source.postMessage(
        {
          type: assistantCalendarAcceptedType,
          requestId: request.requestId,
        },
        event.origin,
      );
    };
    window.addEventListener("message", receiveCalendar);
    return () => {
      window.removeEventListener("message", receiveCalendar);
    };
  }, [onParseContent]);

  const parseFile = useCallback(
    (file: File) => {
      readFile(file, (content) => {
        onParseContent(content);
        if (fileInputRef.current !== null) fileInputRef.current.value = "";
      });
    },
    [onParseContent],
  );

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file !== undefined) parseFile(file);
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setIsDragOver(false);
    const file = event.dataTransfer.files[0];
    if (file !== undefined) parseFile(file);
  };

  const parsePastedContent = () => {
    if (pastedIcsText.trim() === "") {
      showToast(
        isZh
          ? "请先粘贴 AI 生成的 .ics 代码文本"
          : "Please paste .ics code text first.",
      );
      return;
    }
    onParseContent(pastedIcsText);
  };

  const guardSubscriptionLink = (event: MouseEvent) => {
    if (directSubscribeUrl.trim() !== "") return;
    event.preventDefault();
    showToast(isZh ? "请先输入日历订阅 URL" : "Please enter a URL first.");
  };

  const handleAssistantLaunch = (
    event: MouseEvent<HTMLAnchorElement>,
    launch: AssistantLaunch,
    providerName: string,
  ) => {
    if (tripDetails.trim() === "") {
      event.preventDefault();
      showToast(
        isZh
          ? "请先输入或粘贴已经确认好的行程内容"
          : "Enter or paste the finalized trip details first.",
      );
      return;
    }

    void navigator.clipboard.writeText(launch.prompt);
    showToast(
      launch.prefilled
        ? isZh
          ? `正在打开 ${providerName}，完整内容也已复制`
          : `Opening ${providerName}; the full prompt is also copied.`
        : isZh
          ? `完整内容已复制；请在 ${providerName} 中粘贴`
          : `The full prompt was copied. Paste it into ${providerName}.`,
    );
  };

  return (
    <div className={styles.uploadStudio}>
      <div className={styles.hero}>
        <span className={styles.heroBadge}>
          {isZh ? "AI 行程规整与共享" : "AI Itinerary Organizer & Sharing"}
        </span>
        <h1 className={styles.heroTitle}>
          {isZh
            ? "把聊好的旅途，变成清晰的共享日历"
            : "Turn a finished trip into a clear shared calendar"}
        </h1>
        <p className={styles.heroSubtitle}>
          {isZh
            ? "不替您规划，也不改变已经确认的安排；只负责把 AI 对话或旅途笔记规整成标准 .ics，检查后导入或分享。"
            : "No replanning and no changed decisions—just convert finalized AI conversations or travel notes into a clean .ics calendar to review, import, and share."}
        </p>
      </div>

      <div className={styles.uploadCard}>
        <div className={styles.studioTabs} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={inputMode === "upload"}
            className={`${styles.studioTabBtn ?? ""} ${inputMode === "upload" ? (styles.studioTabBtnActive ?? "") : ""}`}
            onClick={() => {
              setInputMode("upload");
            }}
          >
            <UploadIcon />
            <span>{isZh ? "上传 .ics 文件" : "Upload File"}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={inputMode === "ai"}
            className={`${styles.studioTabBtn ?? ""} ${inputMode === "ai" ? (styles.studioTabBtnActive ?? "") : ""}`}
            onClick={() => {
              setInputMode("ai");
            }}
          >
            <SparkleIcon />
            <span>{isZh ? "AI 智能生成" : "AI Generator"}</span>
            <span className={styles.tabBadge}>AI</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={inputMode === "url"}
            className={`${styles.studioTabBtn ?? ""} ${inputMode === "url" ? (styles.studioTabBtnActive ?? "") : ""}`}
            onClick={() => {
              setInputMode("url");
            }}
          >
            <LinkIcon />
            <span>{isZh ? "日历订阅链接" : "Subscribe URL"}</span>
          </button>
        </div>

        {inputMode === "upload" ? (
          <div className={styles.tabContentPanel}>
            <label
              htmlFor={fileInputId}
              className={`${styles.dropzone ?? ""} ${isDragOver ? (styles.dropzoneActive ?? "") : ""}`}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => {
                setIsDragOver(false);
              }}
              onDrop={handleDrop}
            >
              <div className={styles.dropzoneIcon}>
                <UploadIcon size={36} />
              </div>
              <div className={styles.dropzoneHeading}>
                {isZh
                  ? "点击选择 .ics 文件 或 拖拽至此处"
                  : "Click to choose or drag .ics file"}
              </div>
              <div className={styles.dropzoneHint}>
                {isZh
                  ? "自动解析日历事件与待办，并生成实时动态订阅"
                  : "Parses events and tasks to generate live auto-sync feeds"}
              </div>
              <div className={styles.formatPills}>
                <span>Apple Calendar</span>
                <span>Google Calendar</span>
                <span>Outlook</span>
                <span>课表 .ics</span>
              </div>
              <button
                type="button"
                className={styles.switchModeLink}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setInputMode("ai");
                }}
              >
                {isZh
                  ? "✨ 想用自然语言或课表生成？使用 AI 智能生成 ➔"
                  : "✨ Want to generate with natural language? Try AI Mode ➔"}
              </button>
              <input
                id={fileInputId}
                ref={fileInputRef}
                type="file"
                accept=".ics,text/calendar,text/plain"
                className={styles.fileInput}
                onClick={(event) => {
                  event.stopPropagation();
                }}
                onChange={handleFileChange}
              />
            </label>
          </div>
        ) : null}

        {inputMode === "ai" ? (
          <div className={styles.tabContentPanel}>
            <div
              className={styles.aiStepTabs}
              role="tablist"
              aria-label={isZh ? "AI 行程处理步骤" : "AI itinerary steps"}
            >
              <button
                id={aiInputTabId}
                type="button"
                role="tab"
                aria-selected={aiStep === "input"}
                aria-controls={aiInputPanelId}
                className={`${styles.aiStepTab ?? ""} ${aiStep === "input" ? (styles.aiStepTabActive ?? "") : ""}`}
                onClick={() => {
                  setAiStep("input");
                }}
              >
                <span className={styles.aiStepNumber}>1</span>
                <span>{isZh ? "输入行程" : "Enter trip"}</span>
              </button>
              <button
                id={aiParseTabId}
                type="button"
                role="tab"
                aria-selected={aiStep === "parse"}
                aria-controls={aiParsePanelId}
                className={`${styles.aiStepTab ?? ""} ${aiStep === "parse" ? (styles.aiStepTabActive ?? "") : ""}`}
                onClick={() => {
                  setAiStep("parse");
                }}
              >
                <span className={styles.aiStepNumber}>2</span>
                <span>{isZh ? "解析 .ics" : "Parse .ics"}</span>
              </button>
            </div>

            {aiStep === "input" ? (
              <div
                id={aiInputPanelId}
                role="tabpanel"
                aria-labelledby={aiInputTabId}
                className={styles.aiStepPanel}
              >
                <div className={styles.aiLaunchPanel}>
                  <label htmlFor={tripDetailsInputId}>
                    <strong>
                      {isZh ? "输入已经确认好的行程" : "Finalized trip details"}
                    </strong>
                    <span>
                      {isZh
                        ? "航班、住宿、集合时间、地点和备注都可以直接粘贴"
                        : "Paste flights, stays, meeting times, places, and notes."}
                    </span>
                  </label>
                  <textarea
                    id={tripDetailsInputId}
                    className={styles.tripDetailsTextarea}
                    value={tripDetails}
                    onChange={(event) => {
                      setTripDetails(event.target.value);
                    }}
                    placeholder={
                      isZh
                        ? "例如：8 月 25 日 14:20 抵达东京成田机场，16:00 在酒店集合……"
                        : "Example: Land at Tokyo Narita at 14:20 on Aug 25; meet at the hotel at 16:00…"
                    }
                  />
                  <div className={styles.aiProviderLinks}>
                    {aiProviders.map((provider) => {
                      const providerName = aiProviderNames[provider];
                      const launch = createAssistantLaunch(
                        provider,
                        tripDetails,
                        locale,
                      );
                      return (
                        <a
                          key={provider}
                          href={launch.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => {
                            handleAssistantLaunch(event, launch, providerName);
                          }}
                        >
                          <span>{providerName}</span>
                          <strong>
                            {isZh
                              ? `前往 ${providerName}`
                              : `Continue in ${providerName}`}
                          </strong>
                        </a>
                      );
                    })}
                  </div>
                  <p className={styles.aiLaunchNote}>
                    {isZh
                      ? "将打开所选 AI 的网页版本，并尝试自动带入内容；完整提示词也会复制到剪贴板作为兜底。Reminders.work 不会保存这段输入。"
                      : "Opens the selected AI on the web and attempts to prefill it. The full prompt is also copied as a fallback, and Reminders.work does not save this input."}
                  </p>
                </div>
              </div>
            ) : null}

            {aiStep === "parse" ? (
              <div
                id={aiParsePanelId}
                role="tabpanel"
                aria-labelledby={aiParseTabId}
                className={styles.aiStepPanel}
              >
                <div className={styles.aiBanner}>
                  <div className={styles.aiBannerLeft}>
                    <div className={styles.aiBannerTitle}>
                      <SparkleIcon />
                      {isZh
                        ? "AI 旅途内容规整与格式转换"
                        : "AI Itinerary Organizer & Converter"}
                    </div>
                    <div className={styles.aiBannerSubtitle}>
                      {isZh
                        ? "① 输入已确认的行程并选择 AI ➔ ② 让 AI 输出 .ics ➔ ③ 粘贴到下方检查、导入并分享"
                        : "① Enter the finalized trip and choose an AI ➔ ② Ask it for .ics ➔ ③ Paste below to review, import, and share"}
                    </div>
                  </div>
                  <div className={styles.aiBannerRight}>
                    <button
                      type="button"
                      className={styles.btnCopyPrompt}
                      onClick={() => {
                        void navigator.clipboard.writeText(
                          itineraryConversionPrompt[locale],
                        );
                        showToast(
                          isZh
                            ? "已复制转换说明"
                            : "Copied conversion instructions.",
                        );
                      }}
                    >
                      <CopyIcon />
                      <span>
                        {isZh ? "仅复制转换说明" : "Copy instructions only"}
                      </span>
                    </button>
                    <span className={styles.aiAssistantInstallLinks}>
                      <a
                        className={styles.aiAssistantInstallLink}
                        href="/reminders-work.user.js"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {isZh ? "安装油猴脚本" : "Install userscript"}
                      </a>
                      <span aria-hidden="true">·</span>
                      <a
                        className={styles.aiAssistantInstallLink}
                        href="/reminders-work-ai-helper-chrome.zip"
                        download
                      >
                        {isZh
                          ? "下载 Chrome / Edge 扩展"
                          : "Download Chrome / Edge extension"}
                      </a>
                    </span>
                  </div>
                </div>

                <div className={styles.aiEditorContainer}>
                  <textarea
                    className={styles.pasteTextarea}
                    value={pastedIcsText}
                    onChange={(event) => {
                      setPastedIcsText(event.target.value);
                    }}
                    placeholder={
                      isZh
                        ? "在此直接粘贴 AI 生成的 .ics 代码（以 BEGIN:VCALENDAR 开头）..."
                        : "Paste AI-generated .ics code here (starting with BEGIN:VCALENDAR)..."
                    }
                    spellCheck={false}
                  />
                  <div className={styles.editorBottomBar}>
                    <div className={styles.editorBottomLeft}>
                      <button
                        type="button"
                        className={styles.btnSecondaryPill}
                        onClick={() => {
                          setPastedIcsText(sampleIcs(isZh));
                          showToast(
                            isZh
                              ? "已填入 AI 日历代码示例"
                              : "Loaded sample .ics code.",
                          );
                        }}
                      >
                        <FileIcon />
                        <span>{isZh ? "填入示例代码" : "Fill Sample"}</span>
                      </button>
                      {pastedIcsText === "" ? null : (
                        <button
                          type="button"
                          className={styles.btnClearText}
                          onClick={() => {
                            setPastedIcsText("");
                          }}
                        >
                          {isZh ? "清空" : "Clear"}
                        </button>
                      )}
                    </div>
                    <div className={styles.editorBottomRight}>
                      <button
                        type="button"
                        className={styles.btnPrimaryPill}
                        onClick={parsePastedContent}
                      >
                        <span>
                          {isZh ? "立即解析并同步" : "Parse & Sync Calendar"}
                        </span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {inputMode === "url" ? (
          <div className={styles.tabContentPanel}>
            <div className={styles.urlSection}>
              <div className={styles.urlInputContainer}>
                <LinkIcon className={styles.urlInputIcon} size={18} />
                <input
                  type="url"
                  className={styles.urlInputField}
                  placeholder={
                    isZh
                      ? "输入或粘贴 https://... 或 webcal://... 日历链接"
                      : "https://... or webcal://... calendar link"
                  }
                  value={directSubscribeUrl}
                  onChange={(event) => {
                    setDirectSubscribeUrl(event.target.value);
                  }}
                  spellCheck={false}
                />
              </div>
              <div className={styles.urlButtonsRow}>
                <a
                  href={toWebcalUrl(directSubscribeUrl) || "#"}
                  className={`${styles.btnActionPrimary ?? ""} ${directSubscribeUrl.trim() === "" ? (styles.btnDisabled ?? "") : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={guardSubscriptionLink}
                >
                  {isZh
                    ? "一键订阅到 iPhone / Mac 日历"
                    : "Subscribe in Apple Calendar"}
                </a>
                <a
                  href={toGoogleCalendarUrl(directSubscribeUrl) || "#"}
                  className={`${styles.btnActionSecondary ?? ""} ${directSubscribeUrl.trim() === "" ? (styles.btnDisabled ?? "") : ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={guardSubscriptionLink}
                >
                  {isZh ? "添加至 Google 日历" : "Add to Google Calendar"}
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
