import { Form, useNavigation, useRouteLoaderData } from "react-router";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import {
  interpretReminderText,
  type ReminderInterpretationSource,
} from "../../../application/use-cases/interpret-reminder-text";
import type { CapabilityPreset } from "../../../content/capability-presets";
import type { RecurrenceRule } from "../../../domain/reminder/schedule";
import type { DeliveryMode } from "../../../domain/reminder/delivery-plan";
import { suggestUpcomingLocalSchedule } from "../../../domain/reminder/suggest-upcoming-local-schedule";
import styles from "./ReminderComposer.module.css";
import { ActionButton } from "../../ui/ActionButton";
import type { loader as rootLoader } from "../../root";
import { WebPushField } from "./WebPushField";
import { createChromeReminderNormalizer } from "../../browser/chrome-reminder-normalizer";
import type { AppLocale } from "../../i18n";
import {
  composerErrorSummaryDetail,
  shouldShowComposerErrorSummary,
  unmappedComposerFieldErrors,
  visibleComposerFieldErrors,
  type ComposerFieldErrors,
} from "./composer-validation-ui";
import {
  fieldErrorText,
  parseErrorText,
  presetExampleTitle,
  recurrenceLabel,
} from "./reminder-composer-copy";
import type { ComposerActionData } from "./reminder-composer-types";
import {
  CreatedReminderOutcome,
  RecurrenceDraftFields,
  ReminderReview,
} from "./ReminderComposerOutcome";

const zones = [
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Europe/London",
  "Europe/Berlin",
  "America/New_York",
  "America/Los_Angeles",
  "UTC",
] as const;

function fieldValue(
  actionData: ComposerActionData | undefined,
  name: string,
): string {
  if (actionData?.stage === "review") {
    const { reminder } = actionData;
    switch (name) {
      case "title":
        return reminder.title;
      case "deliveryMode":
        return reminder.deliveryMode;
      case "recipientEmail":
        return reminder.recipientEmail ?? "";
      case "pushSubscription":
        return reminder.pushSubscription === undefined
          ? ""
          : JSON.stringify(reminder.pushSubscription);
      case "destinationIds":
        return JSON.stringify(reminder.destinationIds);
      case "localDate":
        return reminder.localDate;
      case "localTime":
        return reminder.localTime;
      case "timeZone":
        return reminder.timeZone;
      default:
        return "";
    }
  }
  if (
    actionData?.stage === "editing" ||
    actionData?.stage === "input-error" ||
    actionData?.stage === "create-error"
  ) {
    return actionData.values[name] ?? "";
  }
  return "";
}

function serverFieldErrors(
  actionData: ComposerActionData | undefined,
): ComposerFieldErrors {
  if (actionData?.stage === "input-error") return actionData.fields;
  if (actionData?.stage === "create-error") return actionData.fields ?? {};
  return {};
}

function FieldError({
  fieldErrors,
  name,
  locale = "en",
}: {
  readonly fieldErrors: ComposerFieldErrors;
  readonly name: string;
  readonly locale?: AppLocale;
}) {
  const errors = fieldErrors[name];
  if (errors === undefined) return null;
  return (
    <span className={styles.fieldError} id={`${name}-error`}>
      {fieldErrorText(name, errors, locale)}
    </span>
  );
}

function setFormValue(
  form: HTMLFormElement,
  name: string,
  value: string,
): void {
  const control = form.elements.namedItem(name);
  if (
    control instanceof HTMLInputElement ||
    control instanceof HTMLSelectElement
  ) {
    control.value = value;
  }
}

export function ReminderComposer({
  actionData,
  preset,
  locale,
}: {
  readonly actionData?: ComposerActionData;
  readonly preset?: CapabilityPreset;
  readonly locale?: AppLocale;
}) {
  const navigation = useNavigation();
  const rootData = useRouteLoaderData<typeof rootLoader>("root");
  const activeLocale = locale ?? rootData?.lang ?? "en";
  const isZh = activeLocale === "zh-CN";
  const t = (english: string, chinese: string) => (isZh ? chinese : english);
  const exampleTitle = presetExampleTitle(preset, activeLocale);
  const pending = navigation.state !== "idle";
  const serverFields = serverFieldErrors(actionData);
  const validationEpoch =
    actionData?.stage === "input-error" || actionData?.stage === "create-error"
      ? `${actionData.stage}:${JSON.stringify(actionData.fields ?? {})}`
      : (actionData?.stage ?? "idle");
  const [dismissal, setDismissal] = useState<{
    readonly epoch: string;
    readonly clearedFields: ReadonlySet<string>;
    readonly pushReady: boolean;
  }>(() => ({
    epoch: validationEpoch,
    clearedFields: new Set(),
    pushReady: false,
  }));
  const clearedFields =
    dismissal.epoch === validationEpoch
      ? dismissal.clearedFields
      : new Set<string>();
  const pushReady =
    dismissal.epoch === validationEpoch ? dismissal.pushReady : false;
  const visibleFieldErrors = visibleComposerFieldErrors(serverFields, {
    clearedFields,
    pushReady,
  });
  const unmappedErrors = unmappedComposerFieldErrors(visibleFieldErrors);
  const showErrorSummary = shouldShowComposerErrorSummary({
    stage: actionData?.stage,
    visibleFieldErrors,
    formMessage:
      actionData?.stage === "create-error" ? actionData.message : undefined,
    serverFieldCount: Object.keys(serverFields).length,
  });
  const hasServerValidation =
    actionData?.stage === "input-error" || actionData?.stage === "create-error";
  const errorSummary = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [scheduleExpanded, setScheduleExpanded] = useState(false);
  const [manualExpanded, setManualExpanded] = useState(
    preset !== undefined || hasServerValidation,
  );
  const [quickText, setQuickText] = useState("");
  const [quickError, setQuickError] = useState<string | null>(null);
  const [quickBusy, setQuickBusy] = useState(false);
  const [interpretationSource, setInterpretationSource] =
    useState<ReminderInterpretationSource>("smart-rules");
  const quickRequest = useRef(0);
  const initialDeliveryMode = (() => {
    const value = fieldValue(actionData, "deliveryMode");
    return value === "web_push" || value === "web_push_email_fallback"
      ? value
      : "email";
  })();
  const [emailSelected, setEmailSelected] = useState(
    initialDeliveryMode !== "web_push",
  );
  const [browserSelected, setBrowserSelected] = useState(
    initialDeliveryMode !== "email",
  );
  const initialDestinationIds = (() => {
    const value = fieldValue(actionData, "destinationIds");
    if (value === "") return [];
    try {
      const parsed = JSON.parse(value) as unknown;
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === "string")
        : [];
    } catch {
      return [];
    }
  })();
  const deliveryMode: DeliveryMode = emailSelected
    ? browserSelected
      ? "web_push_email_fallback"
      : "email"
    : "web_push";
  const [hydrated, setHydrated] = useState(false);
  const [parsedReminder, setParsedReminder] = useState<{
    readonly title: string;
    readonly localDate: string;
    readonly localTime: string;
    readonly timeZone: string;
    readonly recurrence: RecurrenceRule | null;
  } | null>(null);

  function clearFieldError(name: string): void {
    setDismissal((current) => {
      const active =
        current.epoch === validationEpoch
          ? current
          : {
              epoch: validationEpoch,
              clearedFields: new Set<string>(),
              pushReady: false,
            };
      if (active.clearedFields.has(name)) return active;
      const next = new Set(active.clearedFields);
      next.add(name);
      return {
        epoch: validationEpoch,
        clearedFields: next,
        pushReady: active.pushReady,
      };
    });
  }

  function markPushReady(): void {
    setDismissal((current) => {
      const active =
        current.epoch === validationEpoch
          ? current
          : {
              epoch: validationEpoch,
              clearedFields: new Set<string>(),
              pushReady: false,
            };
      if (active.pushReady && active.clearedFields.has("pushSubscription")) {
        return active;
      }
      const next = new Set(active.clearedFields);
      next.add("pushSubscription");
      return {
        epoch: validationEpoch,
        clearedFields: next,
        pushReady: true,
      };
    });
  }

  useEffect(() => {
    if (showErrorSummary) errorSummary.current?.focus();
  }, [showErrorSummary]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setHydrated(true);
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const form = formRef.current;
    if (form === null) return;

    const timeZoneControl = form.elements.namedItem("timeZone");
    if (
      preset === undefined &&
      fieldValue(actionData, "timeZone") === "" &&
      timeZoneControl instanceof HTMLSelectElement
    ) {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected !== "") {
        if (
          ![...timeZoneControl.options].some(
            (option) => option.value === detected,
          )
        ) {
          timeZoneControl.add(new Option(detected, detected));
        }
        timeZoneControl.value = detected;
      }
    }

    if (fieldValue(actionData, "localDate") !== "") return;
    const timeZone =
      timeZoneControl instanceof HTMLSelectElement
        ? timeZoneControl.value
        : (preset?.defaults.timeZone ?? "Asia/Shanghai");
    const storedTime = fieldValue(actionData, "localTime");
    const preferredTime =
      storedTime !== "" ? storedTime : (preset?.defaults.localTime ?? "09:00");
    const suggestion = suggestUpcomingLocalSchedule(
      new Date(),
      timeZone,
      preferredTime,
    );
    if (suggestion === null) return;
    setFormValue(form, "localDate", suggestion.localDate);
    setFormValue(form, "localTime", suggestion.localTime);
  }, [actionData, preset]);

  const manualFieldsExpanded =
    preset !== undefined || hasServerValidation || manualExpanded;

  const readyForDelivery =
    preset !== undefined ||
    hasServerValidation ||
    manualExpanded ||
    parsedReminder !== null;

  const advancedSchedulePreset =
    preset !== undefined &&
    (preset.visibleOptions.includes("recurrence") ||
      preset.visibleOptions.some(
        (option) => option === "lead-time" || option === "lead-times",
      ) ||
      preset.visibleOptions.includes("acknowledgement"))
      ? preset
      : undefined;

  async function applyQuickReminder(timeZoneOverride?: string): Promise<void> {
    const form = formRef.current;
    if (form === null) return;
    const request = ++quickRequest.current;
    const timeZoneControl = form.elements.namedItem("timeZone");
    const timeZone =
      timeZoneOverride ??
      (timeZoneControl instanceof HTMLSelectElement
        ? timeZoneControl.value
        : "UTC");
    setQuickBusy(true);
    const interpretation = await interpretReminderText(
      quickText,
      { now: new Date().toISOString(), timeZone, locale: activeLocale },
      isZh ? undefined : createChromeReminderNormalizer(),
    );
    if (request !== quickRequest.current) return;
    setQuickBusy(false);
    const { result } = interpretation;
    if (!result.ok) {
      setParsedReminder(null);
      setQuickError(parseErrorText(result.code, result.message, activeLocale));
      return;
    }

    setFormValue(form, "title", result.value.title);
    setFormValue(form, "localDate", result.value.localDate);
    setFormValue(form, "localTime", result.value.localTime);
    setParsedReminder(result.value);
    setInterpretationSource(interpretation.source);
    setQuickError(null);
    setManualExpanded(false);
    setScheduleExpanded(false);
  }

  function handleQuickKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key !== "Enter") return;
    event.preventDefault();
    void applyQuickReminder();
  }

  if (actionData?.stage === "created") {
    return (
      <CreatedReminderOutcome actionData={actionData} locale={activeLocale} />
    );
  }

  if (actionData?.stage === "review") {
    return (
      <ReminderReview
        actionData={actionData}
        locale={activeLocale}
        pending={pending}
        turnstileSiteKey={rootData?.turnstileSiteKey ?? ""}
        useLocalTurnstileBypass={rootData?.useLocalTurnstileBypass === true}
      />
    );
  }

  return (
    <Form
      ref={formRef}
      method="post"
      className={styles.form}
      data-ready={readyForDelivery}
      noValidate
    >
      <input type="hidden" name="schemaVersion" value="1" />
      <RecurrenceDraftFields recurrence={parsedReminder?.recurrence} />
      {showErrorSummary ? (
        <div
          ref={errorSummary}
          className={styles.errorSummary}
          role="alert"
          tabIndex={-1}
          data-testid="composer-error-summary"
        >
          <strong>
            {t("Review the reminder details.", "请检查提醒详情。")}
          </strong>
          <span>
            {composerErrorSummaryDetail({
              stage:
                actionData?.stage === "create-error"
                  ? "create-error"
                  : "input-error",
              visibleFieldErrors,
              formMessage:
                actionData?.stage === "create-error"
                  ? actionData.message
                  : undefined,
              locale: activeLocale,
            })}
          </span>
          {unmappedErrors.length === 0 ? null : (
            <span className={styles.fieldError}>
              {unmappedErrors.join(" ")}
            </span>
          )}
        </div>
      ) : null}

      {preset === undefined && !manualExpanded ? (
        <div className={[styles.sectionField, styles.quickSection].join(" ")}>
          <label className={styles.titleLabel} htmlFor="quickReminder">
            {t("What should we remind you about?", "需要提醒您什么？")}
          </label>
          <input
            id="quickReminder"
            className={styles.titleInput}
            name="quickReminder"
            type="text"
            disabled={!hydrated}
            autoComplete="off"
            maxLength={500}
            value={quickText}
            onChange={(event) => {
              quickRequest.current += 1;
              setQuickText(event.target.value);
              setQuickError(null);
              setParsedReminder(null);
              setQuickBusy(false);
            }}
            onKeyDown={handleQuickKeyDown}
            aria-describedby="quickReminder-hint quickReminder-error"
            aria-invalid={quickError === null ? undefined : true}
            placeholder={t(
              "Remind me to send the report tomorrow at 9am",
              "明天上午 9 点提醒我发送周报",
            )}
          />
          <span id="quickReminder-hint" className="visually-hidden">
            {t(
              "Try “in 30 minutes”, “next Monday”, or “every weekday at 9am”. Compatible desktop Chrome can use on-device AI.",
              "例如“30 分钟后”、“下周一上午 9 点”或“每个工作日上午 9 点”。",
            )}
          </span>
          {quickError === null ? null : (
            <span
              className={styles.fieldError}
              id="quickReminder-error"
              role="alert"
            >
              {quickError}
            </span>
          )}
          <button
            type="button"
            className={styles.quickButton}
            onClick={() => {
              void applyQuickReminder();
            }}
            disabled={!hydrated || quickBusy}
          >
            {quickBusy
              ? t("Understanding…", "正在解析…")
              : t("Set date & time", "设定日期与时间")}
          </button>
        </div>
      ) : null}

      {parsedReminder === null || manualExpanded ? null : (
        <section className={styles.parsedPreview} aria-live="polite">
          <span className={styles.parsedMarker}>
            {t("Understood", "已识别")} ·{" "}
            {interpretationSource === "on-device-ai"
              ? t("On-device AI", "设备端 AI")
              : t("Smart rules", "智能规则")}
          </span>
          <strong>{parsedReminder.title}</strong>
          <span>
            {parsedReminder.localDate} · {parsedReminder.localTime} ·{" "}
            {parsedReminder.timeZone}
          </span>
          <span>
            {recurrenceLabel(parsedReminder.recurrence, activeLocale)}
          </span>
        </section>
      )}

      {preset === undefined ? (
        <button
          className={styles.manualToggle}
          type="button"
          aria-controls="manual-reminder-fields"
          aria-expanded={manualExpanded}
          disabled={!hydrated}
          onClick={() => {
            if (manualExpanded) {
              setManualExpanded(false);
              return;
            }
            setParsedReminder(null);
            setQuickError(null);
            setManualExpanded(true);
          }}
        >
          {manualExpanded
            ? t("Use quick create", "使用快速创建")
            : t("Choose date & time manually", "手动选择日期与时间")}
        </button>
      ) : null}

      <div
        className={styles.manualFields}
        id="manual-reminder-fields"
        data-expanded={manualFieldsExpanded}
      >
        <div className={[styles.sectionField, styles.whatSection].join(" ")}>
          <label className={styles.titleLabel} htmlFor="title">
            {t("Reminder", "提醒事项")}
          </label>
          <input
            id="title"
            className={styles.titleInput}
            name="title"
            type="text"
            maxLength={160}
            required
            autoComplete="off"
            defaultValue={fieldValue(actionData, "title") || exampleTitle}
            onChange={() => {
              clearFieldError("title");
            }}
            aria-invalid={
              visibleFieldErrors.title === undefined ? undefined : true
            }
            aria-describedby="title-hint title-error"
            placeholder={
              isZh ? "例如：准备项目发布说明" : (exampleTitle ?? "Add title")
            }
          />
          <span id="title-hint" className="visually-hidden">
            {t(
              "Use a short action you will recognize immediately.",
              "请使用一眼就能识别的简短行动描述。",
            )}
          </span>
          <FieldError
            fieldErrors={visibleFieldErrors}
            name="title"
            locale={activeLocale}
          />
        </div>

        <div className={[styles.sectionField, styles.whenSection].join(" ")}>
          <div
            className={styles.scheduleRow}
            data-with-zone={manualFieldsExpanded ? "true" : "false"}
          >
            <div className={styles.scheduleControl}>
              <label htmlFor="localDate">{t("Date", "日期")}</label>
              <input
                id="localDate"
                name="localDate"
                type="date"
                required
                defaultValue={fieldValue(actionData, "localDate")}
                onChange={() => {
                  clearFieldError("localDate");
                }}
                aria-invalid={
                  visibleFieldErrors.localDate === undefined ? undefined : true
                }
                aria-describedby="localDate-error"
              />
              <FieldError
                fieldErrors={visibleFieldErrors}
                name="localDate"
                locale={activeLocale}
              />
            </div>
            <div className={styles.scheduleControl}>
              <label htmlFor="localTime">{t("Time", "时间")}</label>
              <input
                id="localTime"
                name="localTime"
                type="time"
                required
                defaultValue={
                  fieldValue(actionData, "localTime") ||
                  preset?.defaults.localTime
                }
                onChange={() => {
                  clearFieldError("localTime");
                }}
                aria-invalid={
                  visibleFieldErrors.localTime === undefined ? undefined : true
                }
                aria-describedby="localTime-error"
              />
              <FieldError
                fieldErrors={visibleFieldErrors}
                name="localTime"
                locale={activeLocale}
              />
            </div>
            {manualFieldsExpanded ? (
              <div className={styles.scheduleControl}>
                <label htmlFor="timeZone">{t("Time zone", "时区")}</label>
                <select
                  id="timeZone"
                  name="timeZone"
                  required
                  defaultValue={
                    (fieldValue(actionData, "timeZone") ||
                      preset?.defaults.timeZone) ??
                    "Asia/Shanghai"
                  }
                  onChange={(event) => {
                    clearFieldError("timeZone");
                    if (parsedReminder !== null) {
                      void applyQuickReminder(event.target.value);
                    }
                  }}
                  aria-invalid={
                    visibleFieldErrors.timeZone === undefined ? undefined : true
                  }
                  aria-describedby="timeZone-hint timeZone-error"
                >
                  {zones.map((zone) => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </select>
                <span id="timeZone-hint" className="visually-hidden">
                  {t(
                    "IANA zone so recurring reminders survive clock changes.",
                    "使用 IANA 时区，周期提醒可正确跨越夏令时。",
                  )}
                </span>
                <FieldError
                  fieldErrors={visibleFieldErrors}
                  name="timeZone"
                  locale={activeLocale}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {readyForDelivery && !manualFieldsExpanded ? (
        <div className={styles.timeZoneField}>
          <label htmlFor="timeZone">{t("Time zone", "时区")}</label>
          <select
            id="timeZone"
            name="timeZone"
            required
            defaultValue={fieldValue(actionData, "timeZone") || "Asia/Shanghai"}
            onChange={(event) => {
              clearFieldError("timeZone");
              if (parsedReminder !== null) {
                void applyQuickReminder(event.target.value);
              }
            }}
            aria-invalid={
              visibleFieldErrors.timeZone === undefined ? undefined : true
            }
            aria-describedby="timeZone-hint timeZone-error"
          >
            {zones.map((zone) => (
              <option key={zone} value={zone}>
                {zone}
              </option>
            ))}
          </select>
          <span id="timeZone-hint" className="visually-hidden">
            {t(
              "IANA zone so recurring reminders survive clock changes.",
              "使用 IANA 时区，周期提醒可正确跨越夏令时。",
            )}
          </span>
          <FieldError
            fieldErrors={visibleFieldErrors}
            name="timeZone"
            locale={activeLocale}
          />
        </div>
      ) : null}

      {readyForDelivery ? (
        <fieldset
          className={[styles.sectionField, styles.whoSection].join(" ")}
        >
          <legend className={styles.deliveryLegend}>
            {t("Notify via", "通知方式")}
          </legend>
          <div className={styles.deliveryChoices}>
            <div className={styles.deliveryChipRow}>
              <label
                className={styles.deliveryChip}
                htmlFor="delivery-email"
                data-selected={emailSelected}
              >
                <input
                  id="delivery-email"
                  type="checkbox"
                  checked={emailSelected}
                  onChange={(event) => {
                    if (!event.target.checked && !browserSelected) return;
                    setEmailSelected(event.target.checked);
                    clearFieldError("recipientEmail");
                    clearFieldError("deliveryMode");
                    clearFieldError("pushSubscription");
                  }}
                />
                <span>{t("Email", "电子邮件")}</span>
              </label>

              <label
                className={styles.deliveryChip}
                htmlFor="delivery-browser"
                data-selected={browserSelected}
              >
                <input
                  id="delivery-browser"
                  type="checkbox"
                  checked={browserSelected}
                  onChange={(event) => {
                    if (!event.target.checked && !emailSelected) return;
                    setBrowserSelected(event.target.checked);
                    clearFieldError("pushSubscription");
                    clearFieldError("deliveryMode");
                    clearFieldError("recipientEmail");
                  }}
                />
                <span>{t("This browser", "此浏览器")}</span>
              </label>

              {rootData?.deliveryDestinations.map((destination) => (
                <label className={styles.deliveryChip} key={destination.id}>
                  <input
                    type="checkbox"
                    name="destinationIds"
                    value={destination.id}
                    defaultChecked={initialDestinationIds.includes(
                      destination.id,
                    )}
                    disabled={destination.status === "disabled"}
                  />
                  <span>
                    {destination.label}
                    <span className="visually-hidden">
                      {destination.type === "slack" ? "Slack" : "Webhook"} ·{" "}
                      {destination.detail}
                      {destination.status === "failing"
                        ? t(" · Needs attention", " · 需要处理")
                        : ""}
                    </span>
                  </span>
                </label>
              ))}
            </div>

            {emailSelected && browserSelected ? (
              <p className={styles.deliveryNote}>
                {t(
                  "Backup when browser delivery is unavailable",
                  "浏览器通知不可用时作为备用渠道",
                )}
              </p>
            ) : null}

            {emailSelected ? (
              <div className={styles.deliveryDetail}>
                <label htmlFor="recipientEmail">
                  {t("Email address", "电子邮箱地址")}
                </label>
                <input
                  id="recipientEmail"
                  name="recipientEmail"
                  type="email"
                  required
                  autoComplete="email"
                  defaultValue={fieldValue(actionData, "recipientEmail")}
                  onChange={() => {
                    clearFieldError("recipientEmail");
                  }}
                  aria-invalid={
                    visibleFieldErrors.recipientEmail === undefined
                      ? undefined
                      : true
                  }
                  aria-describedby="recipientEmail-hint recipientEmail-error"
                  placeholder="you@example.com"
                />
                <span id="recipientEmail-hint" className="visually-hidden">
                  {t(
                    "Sends when due. Recipients can stop future delivery from the email.",
                    "到期发送；接收者可在邮件中停止后续投递。",
                  )}
                </span>
                <FieldError
                  fieldErrors={visibleFieldErrors}
                  name="recipientEmail"
                  locale={activeLocale}
                />
              </div>
            ) : null}

            {browserSelected ? (
              <div className={styles.deliveryDetail}>
                <WebPushField
                  publicKey={rootData?.vapidPublicKey ?? ""}
                  initialSubscription={fieldValue(
                    actionData,
                    "pushSubscription",
                  )}
                  fieldError={visibleFieldErrors.pushSubscription}
                  locale={activeLocale}
                  onReady={() => {
                    markPushReady();
                  }}
                />
              </div>
            ) : null}
          </div>
          {rootData?.user === null ? null : (
            <a className={styles.manageDestinations} href="/settings/email">
              {t(
                "Manage Slack and webhook delivery",
                "管理 Slack 与 Webhook 投递",
              )}
            </a>
          )}
          <FieldError
            fieldErrors={visibleFieldErrors}
            name="destinationIds"
            locale={activeLocale}
          />
          <input type="hidden" name="deliveryMode" value={deliveryMode} />
        </fieldset>
      ) : null}

      {advancedSchedulePreset ? (
        <div
          className={styles.scheduleOptions}
          data-expanded={scheduleExpanded}
          data-ready={readyForDelivery}
        >
          <button
            className={styles.optionsToggle}
            type="button"
            aria-controls="schedule-options"
            aria-expanded={scheduleExpanded}
            onClick={() => {
              setScheduleExpanded((expanded) => !expanded);
            }}
          >
            <span className={styles.summaryTitle}>
              {t("Schedule details", "排程详情")}
            </span>
            <span className={styles.summaryMeta}>
              {t("Repeat & lead times", "重复与提前量")}
            </span>
          </button>
          <div className={styles.optionsBody} id="schedule-options">
            {advancedSchedulePreset.visibleOptions.includes("recurrence") ? (
              <>
                <label htmlFor="recurrenceKind">
                  {t("Repeat schedule", "重复规则")}
                </label>
                <select
                  id="recurrenceKind"
                  name="recurrenceKind"
                  defaultValue={advancedSchedulePreset.defaults.recurrenceKind}
                >
                  <option value="daily">{t("Every day", "每天")}</option>
                  <option value="weekly">{t("Every week", "每周")}</option>
                  <option value="monthly">{t("Every month", "每月")}</option>
                </select>
                <input type="hidden" name="recurrenceInterval" value="1" />
              </>
            ) : null}
            {advancedSchedulePreset.visibleOptions.some(
              (option) => option === "lead-time" || option === "lead-times",
            ) ? (
              <fieldset className={styles.leadTimes}>
                <legend>{t("Reminder lead times", "提前提醒时间")}</legend>
                {[30, 1440, 10080].map((minutes) => (
                  <label key={minutes}>
                    <input
                      type="checkbox"
                      name="leadOffsetsMinutes"
                      value={minutes}
                      defaultChecked={advancedSchedulePreset.defaults.leadOffsetsMinutes.includes(
                        minutes,
                      )}
                    />
                    {minutes === 30
                      ? t("30 minutes before", "提前 30 分钟")
                      : minutes === 1440
                        ? t("1 day before", "提前 1 天")
                        : t("7 days before", "提前 7 天")}
                  </label>
                ))}
              </fieldset>
            ) : null}
            {advancedSchedulePreset.visibleOptions.includes(
              "acknowledgement",
            ) ? (
              <p className={styles.hint}>
                {t(
                  "The secure reminder link includes Done, Snooze, Reschedule, and Cancel.",
                  "安全提醒链接支持完成、稍后提醒、改期和取消操作。",
                )}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {readyForDelivery ? (
        <div className={styles.submitDock}>
          <ActionButton
            name="intent"
            value="review"
            state={pending ? "pending" : "idle"}
            pendingLabel={t("Resolving exact time…", "正在解析准确时间…")}
          >
            {t("Review reminder", "核对提醒")}
          </ActionButton>
        </div>
      ) : null}
    </Form>
  );
}
