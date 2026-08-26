import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import { useRouteLoaderData } from "react-router";

import {
  generateEventsIcs,
  generateTodosIcs,
} from "../../../domain/ics/ics-generator";
import { parseIcs } from "../../../domain/ics/ics-parser";
import type {
  IcsEvent,
  IcsTodo,
  ParsedIcsDocument,
} from "../../../domain/ics/ics-types";
import type { loader as rootLoader } from "../../root";
import {
  assistantCalendarShareFailedType,
  assistantCalendarShareReadyType,
} from "./assistant-calendar-bridge";
import { cleanIcsInput, downloadFile } from "./ics-import-files";
import {
  IcsImportInputStudio,
  type AssistantCalendarDelivery,
} from "./IcsImportInputStudio";
import { clearIcsImportInputSession } from "./ics-import-input-session";
import {
  removeNotificationsFromItems,
  removeNotificationsFromIcs,
} from "./ics-notification-sanitizer";
import { toGoogleCalendarUrl, toWebcalUrl } from "./ics-subscription-links";
import styles from "./IcsImporter.module.css";

interface FeedResult {
  readonly feedId: string;
  readonly webcalUrl: string;
  readonly httpUrl: string;
}

interface FeedApiResponse {
  readonly ok: boolean;
  readonly data?: FeedResult;
  readonly value?: FeedResult;
  readonly error?: { readonly code?: string; readonly message?: string };
}

type WorkspaceTab = "events" | "todos" | "guide";

interface ImporterSessionState {
  readonly parsedDoc: ParsedIcsDocument | null;
  readonly selectedEventIds: ReadonlySet<string>;
  readonly selectedTodoIds: ReadonlySet<string>;
  readonly searchQuery: string;
  readonly activeTab: WorkspaceTab;
  readonly feedResult: FeedResult | null;
  readonly activeFeedUrl: string;
}

const emptyImporterSession = (): ImporterSessionState => ({
  parsedDoc: null,
  selectedEventIds: new Set(),
  selectedTodoIds: new Set(),
  searchQuery: "",
  activeTab: "events",
  feedResult: null,
  activeFeedUrl: "",
});

let importerSession = emptyImporterSession();

function assistantShareUrl(result: FeedResult, isZh: boolean): string {
  const base = isZh ? "/zh/import" : "/import";
  return `${window.location.origin}${base}?url=${encodeURIComponent(result.httpUrl)}`;
}

async function requestHostedFeed(
  name: string,
  icsContent: string,
): Promise<{ readonly status: number; readonly body: FeedApiResponse }> {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("icsContent", icsContent);
  const response = await fetch("/api/import-feed", {
    method: "POST",
    body: formData,
  });
  return {
    status: response.status,
    body: await response.json<FeedApiResponse>(),
  };
}

export function IcsImporter({
  locale = "en",
}: {
  readonly locale?: "en" | "zh-CN";
}) {
  const isZh = locale === "zh-CN";
  const rootData = useRouteLoaderData<typeof rootLoader>("root");
  const user = rootData?.user ?? null;
  const authLoginUrl = `/auth/login?return_to=${encodeURIComponent(isZh ? "/zh/import" : "/import")}`;

  const [parsedDoc, setParsedDoc] = useState<ParsedIcsDocument | null>(
    () => importerSession.parsedDoc,
  );
  const [selectedEventIds, setSelectedEventIds] = useState<Set<string>>(
    () => new Set(importerSession.selectedEventIds),
  );
  const [selectedTodoIds, setSelectedTodoIds] = useState<Set<string>>(
    () => new Set(importerSession.selectedTodoIds),
  );
  const [searchQuery, setSearchQuery] = useState(
    () => importerSession.searchQuery,
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(
    () => importerSession.activeTab,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Live Subscription State
  const [isCreatingFeed, setIsCreatingFeed] = useState(false);
  const [feedResult, setFeedResult] = useState<FeedResult | null>(
    () => importerSession.feedResult,
  );
  const [activeFeedUrl, setActiveFeedUrl] = useState(
    () => importerSession.activeFeedUrl,
  );

  useLayoutEffect(() => {
    importerSession = {
      parsedDoc,
      selectedEventIds: new Set(selectedEventIds),
      selectedTodoIds: new Set(selectedTodoIds),
      searchQuery,
      activeTab,
      feedResult,
      activeFeedUrl,
    };
  }, [
    activeFeedUrl,
    activeTab,
    feedResult,
    parsedDoc,
    searchQuery,
    selectedEventIds,
    selectedTodoIds,
  ]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  const handleParseContent = useCallback(
    (content: string, delivery?: AssistantCalendarDelivery) => {
      const cleaned = cleanIcsInput(content);
      if (!cleaned) {
        showToast(
          isZh
            ? "请输入或粘贴 .ics 日历内容"
            : "Please enter or paste .ics content.",
        );
        return;
      }
      try {
        const doc = parseIcs(cleaned);
        if (doc.events.length === 0 && doc.todos.length === 0) {
          showToast(
            isZh
              ? "未在内容中找到有效的日程 (VEVENT) 或待办 (VTODO)"
              : "No valid VEVENT or VTODO items found in content.",
          );
          return;
        }
        setParsedDoc(doc);
        clearIcsImportInputSession();
        setSelectedEventIds(new Set(doc.events.map((e) => e.id)));
        setSelectedTodoIds(new Set(doc.todos.map((t) => t.id)));
        setFeedResult(null);
        setActiveFeedUrl("");
        setSearchQuery("");

        if (doc.events.length === 0 && doc.todos.length > 0) {
          setActiveTab("todos");
        } else {
          setActiveTab("events");
        }
        showToast(
          isZh
            ? `成功解析 ${String(doc.events.length)} 个日程与 ${String(doc.todos.length)} 项待办`
            : `Parsed ${String(doc.events.length)} events and ${String(doc.todos.length)} tasks.`,
        );

        if (!delivery?.createShareLink || delivery.requestId === null) return;

        const sendFailure = (code: string, message: string) => {
          delivery.source.postMessage(
            {
              type: assistantCalendarShareFailedType,
              requestId: delivery.requestId,
              code,
              message,
              ...(code === "AUTH_REQUIRED" ? { loginUrl: authLoginUrl } : {}),
            },
            delivery.origin,
          );
        };

        if (user === null) {
          const message = isZh
            ? "请先登录 Reminders.work，再点击一次获取链接。"
            : "Sign in to Reminders.work, then click again to get the link.";
          sendFailure("AUTH_REQUIRED", message);
          showToast(message);
          return;
        }

        setIsCreatingFeed(true);
        void requestHostedFeed(
          doc.calendarName ?? "Imported Reminders Calendar",
          removeNotificationsFromIcs(cleaned),
        )
          .then(({ status, body }) => {
            const result = body.data ?? body.value;
            if (status === 401 || body.error?.code === "AUTH_REQUIRED") {
              sendFailure(
                "AUTH_REQUIRED",
                body.error?.message ?? "Sign in required",
              );
              return;
            }
            if (!body.ok || result === undefined) {
              sendFailure(
                body.error?.code ?? "CREATE_FAILED",
                body.error?.message ?? "Failed to create share link",
              );
              return;
            }

            const shareUrl = assistantShareUrl(result, isZh);
            setFeedResult(result);
            setActiveFeedUrl(result.httpUrl);
            delivery.source.postMessage(
              {
                type: assistantCalendarShareReadyType,
                requestId: delivery.requestId,
                shareUrl,
              },
              delivery.origin,
            );
            showToast(
              isZh
                ? "共享链接已生成并发送回 AI 页面。"
                : "Share link created and returned to the AI page.",
            );
          })
          .catch(() => {
            sendFailure("NETWORK_ERROR", "Failed to create share link");
          })
          .finally(() => {
            setIsCreatingFeed(false);
          });
      } catch {
        showToast(
          isZh
            ? "无法解析该日历内容，请检查格式"
            : "Failed to parse ICS format.",
        );
      }
    },
    [authLoginUrl, isZh, showToast, user],
  );

  const handleReset = useCallback(() => {
    setParsedDoc(null);
    setFeedResult(null);
    setActiveFeedUrl("");
    setSelectedEventIds(new Set());
    setSelectedTodoIds(new Set());
    setSearchQuery("");
  }, []);

  // Filtered lists based on search
  const filteredEvents = useMemo(() => {
    if (!parsedDoc) return [];
    if (!searchQuery.trim()) return parsedDoc.events;
    const q = searchQuery.toLowerCase();
    return parsedDoc.events.filter(
      (e) =>
        e.summary.toLowerCase().includes(q) ||
        (e.description?.toLowerCase().includes(q) ?? false) ||
        (e.location?.toLowerCase().includes(q) ?? false),
    );
  }, [parsedDoc, searchQuery]);

  const filteredTodos = useMemo(() => {
    if (!parsedDoc) return [];
    if (!searchQuery.trim()) return parsedDoc.todos;
    const q = searchQuery.toLowerCase();
    return parsedDoc.todos.filter(
      (t) =>
        t.summary.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q),
    );
  }, [parsedDoc, searchQuery]);

  const selectedEvents = useMemo(() => {
    if (!parsedDoc) return [];
    return parsedDoc.events.filter((e) => selectedEventIds.has(e.id));
  }, [parsedDoc, selectedEventIds]);

  const selectedTodos = useMemo(() => {
    if (!parsedDoc) return [];
    return parsedDoc.todos.filter((t) => selectedTodoIds.has(t.id));
  }, [parsedDoc, selectedTodoIds]);

  const exportEvents = useMemo(
    () => removeNotificationsFromItems(selectedEvents),
    [selectedEvents],
  );
  const exportTodos = useMemo(
    () => removeNotificationsFromItems(selectedTodos),
    [selectedTodos],
  );

  const toggleEvent = useCallback((id: string) => {
    setSelectedEventIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setSelectedTodoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleAllFilteredEvents = useCallback(() => {
    if (filteredEvents.length === 0) return;
    const allFilteredSelected = filteredEvents.every((e) =>
      selectedEventIds.has(e.id),
    );
    setSelectedEventIds((prev) => {
      const next = new Set(prev);
      for (const e of filteredEvents) {
        if (allFilteredSelected) {
          next.delete(e.id);
        } else {
          next.add(e.id);
        }
      }
      return next;
    });
  }, [filteredEvents, selectedEventIds]);

  const toggleAllFilteredTodos = useCallback(() => {
    if (filteredTodos.length === 0) return;
    const allFilteredSelected = filteredTodos.every((t) =>
      selectedTodoIds.has(t.id),
    );
    setSelectedTodoIds((prev) => {
      const next = new Set(prev);
      for (const t of filteredTodos) {
        if (allFilteredSelected) {
          next.delete(t.id);
        } else {
          next.add(t.id);
        }
      }
      return next;
    });
  }, [filteredTodos, selectedTodoIds]);

  // Generate Live Webcal Subscription (Requires Auth)
  const handleGenerateSubscription = useCallback(async () => {
    if (selectedEvents.length === 0 && selectedTodos.length === 0) {
      showToast(
        isZh ? "请先选择至少一个事件或待办" : "Select at least one item.",
      );
      return;
    }

    if (user === null) {
      window.location.href = authLoginUrl;
      return;
    }

    setIsCreatingFeed(true);

    try {
      const icsContent = generateEventsIcs(
        exportEvents,
        parsedDoc?.calendarName ?? "Imported Calendar",
      );

      const formData = new FormData();
      formData.append(
        "name",
        parsedDoc?.calendarName ?? "Imported Reminders Calendar",
      );
      formData.append("icsContent", icsContent);

      const response = await fetch("/api/import-feed", {
        method: "POST",
        body: formData,
      });

      if (response.status === 401) {
        window.location.href = authLoginUrl;
        return;
      }

      const json = await response.json<{
        readonly ok: boolean;
        readonly data?: FeedResult;
        readonly value?: FeedResult;
        readonly error?: { readonly code?: string; readonly message?: string };
      }>();

      if (!json.ok && json.error?.code === "AUTH_REQUIRED") {
        window.location.href = authLoginUrl;
        return;
      }

      const resultData = json.data ?? json.value;
      if (json.ok && resultData) {
        setFeedResult(resultData);
        setActiveFeedUrl(resultData.httpUrl);
        showToast(
          isZh
            ? "动态订阅链接已生成！点击即可一键添加到手机日历"
            : "Subscription link created! Tap to subscribe.",
        );
      } else {
        showToast(
          json.error?.message ??
            (isZh ? "生成订阅链接失败" : "Failed to create subscription link."),
        );
      }
    } catch {
      showToast(isZh ? "网络请求错误，请重试" : "Network error, please retry.");
    } finally {
      setIsCreatingFeed(false);
    }
  }, [
    exportEvents,
    selectedEvents.length,
    selectedTodos,
    user,
    parsedDoc,
    isZh,
    showToast,
    authLoginUrl,
  ]);

  // Export handlers
  const handleExportEventsIcs = useCallback(() => {
    if (selectedEvents.length === 0) {
      showToast(
        isZh ? "请先选择至少一个日历事件" : "Select at least one event.",
      );
      return;
    }
    const icsContent = generateEventsIcs(
      exportEvents,
      parsedDoc?.calendarName ?? "Calendar Events",
    );
    downloadFile(icsContent, "events.ics", "text/calendar");
    showToast(
      isZh
        ? "已生成 events.ics 离线文件"
        : "Downloaded events.ics backup file.",
    );
  }, [selectedEvents, exportEvents, parsedDoc, isZh, showToast]);

  const handleExportTodosIcs = useCallback(() => {
    if (selectedTodos.length === 0) {
      showToast(
        isZh ? "请先选择至少一个待办事项" : "Select at least one task.",
      );
      return;
    }
    const icsContent = generateTodosIcs(
      exportTodos,
      parsedDoc?.calendarName ?? "Reminders",
    );
    downloadFile(icsContent, "reminders.ics", "text/calendar");
    showToast(
      isZh
        ? "已生成 reminders.ics 待办文件"
        : "Downloaded reminders.ics for To-Do apps.",
    );
  }, [selectedTodos, exportTodos, parsedDoc, isZh, showToast]);

  const handleCopyTodoList = useCallback(() => {
    if (selectedTodos.length === 0) {
      showToast(isZh ? "请先选择待办事项" : "No tasks selected.");
      return;
    }
    const listText = selectedTodos
      .map((t) => {
        const due = t.dueLocal ? ` (Due: ${t.dueLocal.replace("T", " ")})` : "";
        const desc = t.description ? `\n   ${t.description}` : "";
        return `- [ ] ${t.summary}${due}${desc}`;
      })
      .join("\n");

    navigator.clipboard
      .writeText(listText)
      .then(
        () => {
          showToast(
            isZh
              ? "已复制待办清单到剪贴板，可直接粘贴到备忘录/滴答清单/Things"
              : "Tasks copied to clipboard in Markdown format.",
          );
        },
        () => {
          showToast("Failed to copy");
        },
      )
      .catch(() => {
        showToast("Failed to copy");
      });
  }, [selectedTodos, isZh, showToast]);

  return (
    <div className={styles.importerRoot}>
      {/* State 1: Upload Studio (Empty State) */}
      {!parsedDoc ? (
        <IcsImportInputStudio
          locale={locale}
          onParseContent={handleParseContent}
          showToast={showToast}
        />
      ) : (
        /* State 2: Parsed Workspace Studio (2-Column Desktop, Responsive Mobile) */
        <div className={styles.workspace}>
          {/* Top Workspace Header */}
          <div className={styles.workspaceHeader}>
            <div className={styles.workspaceTitleGroup}>
              <span className={styles.workspaceEyebrow}>
                {isZh ? "日历工作区" : "Calendar Workspace"}
              </span>
              <div className={styles.workspaceHeadingRow}>
                <h1 className={styles.workspaceTitle}>
                  {parsedDoc.calendarName ??
                    (isZh ? "已解析日历" : "Parsed Calendar")}
                </h1>
                <div className={styles.workspaceStats}>
                  <span className={styles.statBadge}>
                    {String(parsedDoc.events.length)} {isZh ? "日程" : "Events"}
                  </span>
                  <span className={styles.statBadge}>
                    {String(parsedDoc.todos.length)} {isZh ? "待办" : "Tasks"}
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.workspaceHeaderActions}>
              <button
                type="button"
                className={styles.reuploadBtn}
                onClick={handleReset}
              >
                {isZh ? "更换文件" : "Switch File"}
              </button>
            </div>
          </div>

          {/* 2-Column Split Layout */}
          <div className={styles.splitLayout}>
            {/* Left Column: Interactive Inspector & Timeline */}
            <div className={styles.mainInspector}>
              {/* Segmented Controls & Search Toolbar */}
              <div className={styles.inspectorToolbar}>
                <div className={styles.segmentedControl} role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "events"}
                    className={`${styles.segmentBtn ?? ""} ${activeTab === "events" ? (styles.segmentActive ?? "") : ""}`}
                    onClick={() => {
                      setActiveTab("events");
                    }}
                  >
                    <span>{isZh ? "日程清单" : "Events"}</span>
                    <span className={styles.segmentBadge}>
                      {String(parsedDoc.events.length)}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "todos"}
                    className={`${styles.segmentBtn ?? ""} ${activeTab === "todos" ? (styles.segmentActive ?? "") : ""}`}
                    onClick={() => {
                      setActiveTab("todos");
                    }}
                  >
                    <span>{isZh ? "待办提醒" : "Tasks"}</span>
                    <span className={styles.segmentBadge}>
                      {String(parsedDoc.todos.length)}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "guide"}
                    className={`${styles.segmentBtn ?? ""} ${activeTab === "guide" ? (styles.segmentActive ?? "") : ""}`}
                    onClick={() => {
                      setActiveTab("guide");
                    }}
                  >
                    <span>{isZh ? "同步帮助" : "Sync Guide"}</span>
                  </button>
                </div>

                {activeTab !== "guide" ? (
                  <div className={styles.searchBox}>
                    <input
                      type="text"
                      className={styles.searchInput}
                      placeholder={
                        isZh
                          ? "搜索日程标题或地点..."
                          : "Filter by title or location..."
                      }
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                      }}
                    />
                    {searchQuery ? (
                      <button
                        type="button"
                        className={styles.searchClearBtn}
                        onClick={() => {
                          setSearchQuery("");
                        }}
                      >
                        ×
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>

              {/* Tab 1: Events */}
              {activeTab === "events" ? (
                <div className={styles.contentListArea}>
                  {filteredEvents.length > 0 ? (
                    <>
                      <div className={styles.bulkActionBar}>
                        <label className={styles.bulkCheckboxLabel}>
                          <input
                            type="checkbox"
                            checked={
                              filteredEvents.every((e) =>
                                selectedEventIds.has(e.id),
                              ) && filteredEvents.length > 0
                            }
                            onChange={toggleAllFilteredEvents}
                          />
                          <span>
                            {isZh
                              ? `全选 (${String(selectedEvents.length)}/${String(parsedDoc.events.length)})`
                              : `Select All (${String(selectedEvents.length)}/${String(parsedDoc.events.length)})`}
                          </span>
                        </label>
                      </div>

                      <div className={styles.eventGrid}>
                        {filteredEvents.map((event: IcsEvent) => {
                          const isSelected = selectedEventIds.has(event.id);
                          return (
                            <div
                              key={event.id}
                              className={`${styles.timelineCard ?? ""} ${isSelected ? (styles.timelineCardSelected ?? "") : ""}`}
                              onClick={() => {
                                toggleEvent(event.id);
                              }}
                            >
                              <div className={styles.timelineCheckboxWrapper}>
                                <input
                                  type="checkbox"
                                  className={styles.timelineCheckbox}
                                  checked={isSelected}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    toggleEvent(event.id);
                                  }}
                                  aria-label={event.summary}
                                />
                              </div>

                              <div className={styles.timelineCardContent}>
                                <div className={styles.timelineCardHeader}>
                                  <span className={styles.timelineCardTitle}>
                                    {event.summary}
                                  </span>
                                  {event.recurrenceRule ? (
                                    <span className={styles.tagRecurring}>
                                      {isZh ? "循环" : "Recurring"}
                                    </span>
                                  ) : null}
                                </div>

                                <div className={styles.timelineCardMeta}>
                                  <span className={styles.metaTime}>
                                    {event.startLocal.replace("T", " ")}
                                    {event.endLocal
                                      ? ` ~ ${event.endLocal.replace("T", " ")}`
                                      : ""}
                                    {event.isAllDay
                                      ? ` (${isZh ? "全天" : "All-day"})`
                                      : ""}
                                  </span>

                                  {event.location ? (
                                    <span className={styles.metaLocation}>
                                      {event.location}
                                    </span>
                                  ) : null}

                                  {event.alarms.length > 0 ? (
                                    <span className={styles.metaAlarm}>
                                      {String(event.alarms.length)}{" "}
                                      {isZh ? "提醒" : "alarms"}
                                    </span>
                                  ) : null}
                                </div>

                                {event.description ? (
                                  <div className={styles.timelineDescription}>
                                    {event.description}
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className={styles.emptyResultsBox}>
                      {searchQuery
                        ? isZh
                          ? "没有找到匹配的日程。"
                          : "No events match your filter."
                        : isZh
                          ? "此日历中没有日程事件 (VEVENT)。"
                          : "No calendar events found in this file."}
                    </div>
                  )}
                </div>
              ) : null}

              {/* Tab 2: Todos */}
              {activeTab === "todos" ? (
                <div className={styles.contentListArea}>
                  {filteredTodos.length > 0 ? (
                    <>
                      <div className={styles.bulkActionBar}>
                        <label className={styles.bulkCheckboxLabel}>
                          <input
                            type="checkbox"
                            checked={
                              filteredTodos.every((t) =>
                                selectedTodoIds.has(t.id),
                              ) && filteredTodos.length > 0
                            }
                            onChange={toggleAllFilteredTodos}
                          />
                          <span>
                            {isZh
                              ? `全选 (${String(selectedTodos.length)}/${String(parsedDoc.todos.length)})`
                              : `Select All (${String(selectedTodos.length)}/${String(parsedDoc.todos.length)})`}
                          </span>
                        </label>
                      </div>

                      <div className={styles.eventGrid}>
                        {filteredTodos.map((todo: IcsTodo) => {
                          const isSelected = selectedTodoIds.has(todo.id);
                          return (
                            <div
                              key={todo.id}
                              className={`${styles.timelineCard ?? ""} ${isSelected ? (styles.timelineCardSelected ?? "") : ""}`}
                              onClick={() => {
                                toggleTodo(todo.id);
                              }}
                            >
                              <div className={styles.timelineCheckboxWrapper}>
                                <input
                                  type="checkbox"
                                  className={styles.timelineCheckbox}
                                  checked={isSelected}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    toggleTodo(todo.id);
                                  }}
                                  aria-label={todo.summary}
                                />
                              </div>

                              <div className={styles.timelineCardContent}>
                                <div className={styles.timelineCardHeader}>
                                  <span className={styles.timelineCardTitle}>
                                    {todo.summary}
                                  </span>
                                  {todo.priority !== undefined &&
                                  todo.priority === 1 ? (
                                    <span className={styles.tagPriority}>
                                      {isZh ? "高优先级" : "High Priority"}
                                    </span>
                                  ) : null}
                                  {todo.status === "COMPLETED" ? (
                                    <span className={styles.tagCompleted}>
                                      {isZh ? "已完成" : "Completed"}
                                    </span>
                                  ) : null}
                                </div>

                                <div className={styles.timelineCardMeta}>
                                  {todo.dueLocal ? (
                                    <span className={styles.metaTime}>
                                      {isZh ? "截止: " : "Due: "}
                                      {todo.dueLocal.replace("T", " ")}
                                    </span>
                                  ) : null}

                                  {todo.alarms.length > 0 ? (
                                    <span className={styles.metaAlarm}>
                                      {String(todo.alarms.length)}{" "}
                                      {isZh ? "闹钟" : "alarms"}
                                    </span>
                                  ) : null}
                                </div>

                                {todo.description ? (
                                  <div className={styles.timelineDescription}>
                                    {todo.description}
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className={styles.emptyResultsBox}>
                      {searchQuery
                        ? isZh
                          ? "没有找到匹配的待办。"
                          : "No tasks match your filter."
                        : isZh
                          ? "此日历中未包含 VTODO 待办事项。"
                          : "No tasks (VTODO) found in this file."}
                    </div>
                  )}
                </div>
              ) : null}

              {/* Tab 3: Guide */}
              {activeTab === "guide" ? (
                <div className={styles.guideContainer}>
                  <div className={styles.guideSection}>
                    <h2 className={styles.guideTitle}>
                      {isZh
                        ? "多端日历自动同步工作原理"
                        : "How Multi-Device Sync Works"}
                    </h2>
                    <p className={styles.guideParagraph}>
                      {isZh
                        ? "动态日历订阅使用标准的 webcal:// (RFC 5545) 协议。订阅后，手机日历会在后台自动向云端拉取更新，并借助 iCloud 或 Google 云端在您的手机、平板、电脑和手表之间实时无缝流转。"
                        : "Dynamic subscriptions utilize standard webcal:// feeds. Once subscribed, native calendar apps fetch background updates and synchronize across iPhone, iPad, Mac, and Apple Watch."}
                    </p>

                    <div className={styles.guideGrid}>
                      <div className={styles.guideCard}>
                        <div className={styles.guideCardTitle}>
                          {isZh ? "iPhone / iPad / Mac" : "Apple Ecosystem"}
                        </div>
                        <p className={styles.guideCardText}>
                          {isZh
                            ? "点击右侧【一键订阅到 iPhone / Mac 日历】，手机会自动唤起原生“添加日历”确认窗，添加后通过 iCloud 自动在全设备同步。"
                            : "Click 'Subscribe in Apple Calendar' to prompt native iOS subscription with iCloud background push."}
                        </p>
                      </div>

                      <div className={styles.guideCard}>
                        <div className={styles.guideCardTitle}>
                          {isZh ? "Google 日历 / 安卓" : "Google & Android"}
                        </div>
                        <p className={styles.guideCardText}>
                          {isZh
                            ? "点击【添加至 Google 日历】，网页端将直接授权并加入您的 Google 账号，随后推送到绑定的所有安卓手机与应用。"
                            : "Click 'Add to Google Calendar' to bind the feed into Google's cloud and push to Android devices."}
                        </p>
                      </div>

                      <div className={styles.guideCard}>
                        <div className={styles.guideCardTitle}>
                          {isZh ? "Outlook / 华为 / 小米" : "Outlook & Others"}
                        </div>
                        <p className={styles.guideCardText}>
                          {isZh
                            ? "复制订阅输入框中的 URL，在系统日历的“从互联网订阅日历”中粘贴链接即可。"
                            : "Copy the feed URL and paste into 'Subscribe from Web' in Outlook or OEM Calendar apps."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Right Column: Sticky Synchronization & Export Hub */}
            <aside
              className={styles.sideHub}
              aria-label={isZh ? "同步与导出面板" : "Sync & Export Hub"}
            >
              {/* Primary Sync Card */}
              <div className={styles.hubCard}>
                <div className={styles.hubCardHeader}>
                  <div className={styles.hubCardHeading}>
                    {isZh ? "云端动态日历同步" : "Cloud Dynamic Sync"}
                  </div>
                  <span className={styles.hubBadge}>
                    {feedResult
                      ? isZh
                        ? "已在线"
                        : "Active"
                      : isZh
                        ? "推荐"
                        : "Recommended"}
                  </span>
                </div>

                <p className={styles.hubCardSubtitle}>
                  {isZh
                    ? "生成专属 webcal:// 订阅链接，在手机系统日历中常驻并自动保持最新状态。"
                    : "Create a live webcal feed to keep your mobile Calendar automatically synchronized."}
                </p>

                {feedResult ? (
                  <div className={styles.activeFeedBlock}>
                    <div className={styles.feedUrlInputContainer}>
                      <input
                        type="text"
                        className={styles.feedUrlInputField}
                        value={activeFeedUrl || feedResult.httpUrl}
                        onChange={(e) => {
                          setActiveFeedUrl(e.target.value);
                        }}
                        readOnly
                        spellCheck={false}
                        onClick={(e) => {
                          (e.target as HTMLInputElement).select();
                        }}
                      />
                      <button
                        type="button"
                        className={styles.feedUrlCopyBtn}
                        title={isZh ? "复制链接" : "Copy URL"}
                        onClick={() => {
                          void navigator.clipboard.writeText(
                            activeFeedUrl || feedResult.httpUrl,
                          );
                          showToast(
                            isZh ? "已复制订阅链接" : "Feed URL copied!",
                          );
                        }}
                      >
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
                          <rect
                            x="9"
                            y="9"
                            width="13"
                            height="13"
                            rx="2"
                            ry="2"
                          />
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                      </button>
                    </div>

                    <button
                      type="button"
                      className={styles.feedShareLinkBtn}
                      onClick={() => {
                        const base = isZh ? "/zh/import" : "/import";
                        const shareUrl = `${window.location.origin}${base}?url=${encodeURIComponent(activeFeedUrl || feedResult.httpUrl)}`;
                        void navigator.clipboard.writeText(shareUrl);
                        showToast(
                          isZh
                            ? "已复制分享链接！别人打开后一键即可订阅"
                            : "Share link copied! One click to subscribe.",
                        );
                      }}
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="18" cy="5" r="3" />
                        <circle cx="6" cy="12" r="3" />
                        <circle cx="18" cy="19" r="3" />
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                      </svg>
                      {isZh
                        ? "复制分享链接（别人一键订阅）"
                        : "Copy Share Link (one-click subscribe)"}
                    </button>

                    <div className={styles.feedActionCol}>
                      <a
                        href={toWebcalUrl(
                          activeFeedUrl || feedResult.webcalUrl,
                        )}
                        className={styles.btnActionPrimary}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {isZh
                          ? "一键订阅到 iPhone / Mac 日历"
                          : "Subscribe in Apple Calendar"}
                      </a>

                      <a
                        href={toGoogleCalendarUrl(
                          activeFeedUrl || feedResult.webcalUrl,
                        )}
                        className={styles.btnActionSecondary}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {isZh ? "添加至 Google 日历" : "Add to Google Calendar"}
                      </a>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={styles.btnGenerateFeed}
                    onClick={() => {
                      void handleGenerateSubscription();
                    }}
                    disabled={isCreatingFeed || selectedEvents.length === 0}
                  >
                    <span className={styles.btnGenerateMainText}>
                      {isCreatingFeed
                        ? isZh
                          ? "正在生成专属订阅..."
                          : "Generating..."
                        : isZh
                          ? "生成动态同步链接 (webcal://)"
                          : "Create Live Sync Link (webcal://)"}
                    </span>
                    <span className={styles.btnGenerateSubText}>
                      {isZh
                        ? `包含已选 ${String(selectedEvents.length)} 个日程`
                        : `Auto-sync ${String(selectedEvents.length)} selected events`}
                      {user === null ? (
                        <span className={styles.inlineAuthTag}>
                          {isZh ? "需登录" : "Sign In"}
                        </span>
                      ) : null}
                    </span>
                  </button>
                )}
              </div>

              {/* Secondary Offline Backups */}
              <div className={styles.hubSecondaryCard}>
                <div className={styles.secondaryHeader}>
                  {isZh ? "单次离线导出" : "Offline Snapshots"}
                </div>

                <div className={styles.secondaryActionList}>
                  <button
                    type="button"
                    className={styles.secondaryActionRow}
                    onClick={handleExportEventsIcs}
                    disabled={selectedEvents.length === 0}
                  >
                    <span className={styles.secondaryActionTitle}>
                      {isZh ? "下载日历文件 (.ics)" : "Download Events (.ics)"}
                    </span>
                    <span className={styles.secondaryActionHint}>
                      {isZh
                        ? `${String(selectedEvents.length)} 个事件`
                        : `${String(selectedEvents.length)} items`}
                    </span>
                  </button>

                  <button
                    type="button"
                    className={styles.secondaryActionRow}
                    onClick={handleExportTodosIcs}
                    disabled={selectedTodos.length === 0}
                  >
                    <span className={styles.secondaryActionTitle}>
                      {isZh ? "导出待办事项 (.ics)" : "Export Reminders (.ics)"}
                    </span>
                    <span className={styles.secondaryActionHint}>
                      {isZh
                        ? `${String(selectedTodos.length)} 个待办`
                        : `${String(selectedTodos.length)} tasks`}
                    </span>
                  </button>

                  <button
                    type="button"
                    className={styles.secondaryActionRow}
                    onClick={handleCopyTodoList}
                    disabled={selectedTodos.length === 0}
                  >
                    <span className={styles.secondaryActionTitle}>
                      {isZh ? "复制 Markdown 清单" : "Copy Markdown Checklist"}
                    </span>
                    <span className={styles.secondaryActionHint}>
                      {isZh ? "用于备忘录/滴答" : "For Notes/Notion"}
                    </span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {toastMessage ? <div className={styles.toast}>{toastMessage}</div> : null}
    </div>
  );
}
