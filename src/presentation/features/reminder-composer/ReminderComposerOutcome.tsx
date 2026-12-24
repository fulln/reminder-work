import { useEffect, useState } from "react";
import { Form, useLocation } from "react-router";

import type { CalendarExportData } from "../../../application/contracts/calendar-export";
import { exportReminderCalendar } from "../../../application/use-cases/export-calendar";
import type { ReviewedReminder } from "../../../application/use-cases/review-reminder";
import type { RecurrenceRule } from "../../../domain/reminder/schedule";
import type { AppLocale } from "../../i18n";
import { ActionButton } from "../../ui/ActionButton";
import styles from "./ReminderComposer.module.css";
import { LiveCountdown } from "./LiveCountdown";
import { recurrenceLabel } from "./reminder-composer-copy";
import type {
  CreatedComposerActionData,
  ReviewComposerActionData,
} from "./reminder-composer-types";
import { TurnstileField } from "./TurnstileField";

export function RecurrenceDraftFields({
  recurrence,
}: {
  readonly recurrence?: RecurrenceRule | null;
}) {
  if (recurrence === null || recurrence === undefined) return null;
  return (
    <>
      <input type="hidden" name="recurrenceKind" value={recurrence.kind} />
      <input
        type="hidden"
        name="recurrenceInterval"
        value={recurrence.interval}
      />
      {recurrence.kind === "weekly"
        ? recurrence.weekdays.map((weekday) => (
            <input
              key={weekday}
              type="hidden"
              name="recurrenceWeekdays"
              value={weekday}
            />
          ))
        : null}
      {recurrence.kind === "monthly" ? (
        <input
          type="hidden"
          name="recurrenceDayOfMonth"
          value={recurrence.dayOfMonth}
        />
      ) : null}
    </>
  );
}

function HiddenDraft({ reminder }: { readonly reminder: ReviewedReminder }) {
  return (
    <>
      <input type="hidden" name="schemaVersion" value="1" />
      <input type="hidden" name="title" value={reminder.title} />
      <input type="hidden" name="deliveryMode" value={reminder.deliveryMode} />
      {reminder.recipientEmail === undefined ? null : (
        <input
          type="hidden"
          name="recipientEmail"
          value={reminder.recipientEmail}
        />
      )}
      {reminder.pushSubscription === undefined ? null : (
        <input
          type="hidden"
          name="pushSubscription"
          value={JSON.stringify(reminder.pushSubscription)}
        />
      )}
      {reminder.destinationIds.map((destinationId) => (
        <input
          key={destinationId}
          type="hidden"
          name="destinationIds"
          value={destinationId}
        />
      ))}
      <input type="hidden" name="localDate" value={reminder.localDate} />
      <input type="hidden" name="localTime" value={reminder.localTime} />
      <input type="hidden" name="timeZone" value={reminder.timeZone} />
      {reminder.disambiguation === undefined ? null : (
        <input
          type="hidden"
          name="disambiguation"
          value={reminder.disambiguation}
        />
      )}
      <RecurrenceDraftFields recurrence={reminder.recurrence} />
      {reminder.leadOffsetsMinutes?.map((minutes) => (
        <input
          key={minutes}
          type="hidden"
          name="leadOffsetsMinutes"
          value={minutes}
        />
      ))}
    </>
  );
}

function CalendarExportForm({
  calendar,
  locale,
}: {
  readonly calendar: CalendarExportData;
  readonly locale: AppLocale;
}) {
  const copy =
    locale === "zh-CN"
      ? {
          opening: "正在打开日历…",
          share: "添加一次性日历提醒",
          download: "下载一次性日历事件",
          shareHint: "使用系统分享面板 · 邮件提醒将在到期时直接发送",
          downloadHint:
            "适用于 Apple 日历、Google 日历和 Outlook · 邮件提醒将在到期时直接发送",
        }
      : {
          opening: "Opening calendar…",
          share: "Add this reminder once",
          download: "Download one-time calendar event",
          shareHint:
            "Uses your system share sheet · recipient email reminders send directly when due",
          downloadHint:
            "For Apple Calendar · Google Calendar · Outlook · recipient email reminders send directly when due",
        };
  const [systemShareAvailable, setSystemShareAvailable] = useState(false);
  const [sharingCalendar, setSharingCalendar] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const probe = new File(
        ["BEGIN:VCALENDAR\r\nEND:VCALENDAR\r\n"],
        "reminder.ics",
        { type: "text/calendar" },
      );
      setSystemShareAvailable(
        typeof navigator.share === "function" &&
          typeof navigator.canShare === "function" &&
          navigator.canShare({ files: [probe] }),
      );
    });
    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <form
      action="/calendar.ics"
      method="post"
      className={styles.calendarExport}
      onSubmit={(event) => {
        if (!systemShareAvailable) return;
        event.preventDefault();
        const form = event.currentTarget;
        setSharingCalendar(true);
        const contents = exportReminderCalendar(calendar, {
          now: new Date(),
          origin: window.location.origin,
        });
        const file = new File([contents], "reminder.ics", {
          type: "text/calendar",
        });
        void navigator
          .share({ files: [file], title: calendar.title })
          .catch((error: unknown) => {
            if (error instanceof DOMException && error.name === "AbortError") {
              return;
            }
            HTMLFormElement.prototype.submit.call(form);
          })
          .finally(() => {
            setSharingCalendar(false);
          });
      }}
    >
      <input type="hidden" name="title" value={calendar.title} />
      <input
        type="hidden"
        name="schedule"
        value={JSON.stringify(calendar.schedule)}
      />
      {calendar.managePath === undefined ? null : (
        <input type="hidden" name="managePath" value={calendar.managePath} />
      )}
      <button
        type="submit"
        className={styles.calendarButton}
        disabled={sharingCalendar}
      >
        <span aria-hidden="true">＋</span>
        {sharingCalendar
          ? copy.opening
          : systemShareAvailable
            ? copy.share
            : copy.download}
      </button>
      <small>{systemShareAvailable ? copy.shareHint : copy.downloadHint}</small>
    </form>
  );
}

export function CreatedReminderOutcome({
  actionData,
  locale,
}: {
  readonly actionData: CreatedComposerActionData;
  readonly locale: AppLocale;
}) {
  const isZh = locale === "zh-CN";
  const t = (english: string, chinese: string) => (isZh ? chinese : english);
  const location = useLocation();
  const emailDelivery = actionData.result.channels.includes("email");
  const browserDelivery = actionData.result.channels.includes("web_push");
  const destinationCount = actionData.result.destinationCount ?? 0;

  return (
    <section className={styles.result} aria-labelledby="active-title">
      <p className={styles.step}>
        {t("Reminder active", "提醒已启用")} ·{" "}
        {emailDelivery ? t("Email", "邮件") : t("Browser", "浏览器")}
        {emailDelivery && browserDelivery ? t(" + browser", " + 浏览器") : ""}
        {t(" delivery", "投递")}
        {destinationCount === 0
          ? ""
          : isZh
            ? ` + ${String(destinationCount)} 个已保存渠道`
            : ` + ${String(destinationCount)} saved destination${destinationCount === 1 ? "" : "s"}`}
      </p>
      <h2 id="active-title">
        {emailDelivery
          ? t("Your reminder is active", "您的提醒已启用")
          : t("This browser will remind you", "此浏览器会按时提醒您")}
      </h2>
      <LiveCountdown
        title={actionData.result.title}
        dueAt={actionData.result.dueAt}
        channels={actionData.result.channels}
        manageToken={actionData.result.manageToken}
        locale={locale}
      />
      <p>
        {emailDelivery
          ? t(
              "We’ll send the reminder when it is due. Every email includes unsubscribe controls for the recipient.",
              "提醒到期时我们会发送邮件，每封邮件都包含接收者可用的退订入口。",
            )
          : t(
              "A system notification will open its secure management page when it is due.",
              "到期时，系统通知会打开安全的提醒管理页面。",
            )}
      </p>
      {browserDelivery && emailDelivery ? (
        <p>
          {t(
            "If browser notifications fail, the email reminder still sends at the scheduled time.",
            "即使浏览器通知失败，邮件提醒仍会在预定时间发送。",
          )}
        </p>
      ) : null}
      <div className={styles.resultActions}>
        <a
          className={styles.previewLink}
          href={`/manage/${actionData.result.manageToken}`}
        >
          {t("Manage reminder", "管理提醒")}
        </a>
        <Form
          method="get"
          action={location.pathname}
          className={styles.createAnother}
        >
          <button type="submit" className={styles.secondaryButton}>
            {t("Create another reminder", "再创建一个提醒")}
          </button>
        </Form>
      </div>
      {actionData.calendar === undefined ? null : (
        <CalendarExportForm calendar={actionData.calendar} locale={locale} />
      )}
    </section>
  );
}

function deliveryLabel(reminder: ReviewedReminder, locale: AppLocale): string {
  const isZh = locale === "zh-CN";
  const channel =
    reminder.deliveryMode === "email"
      ? isZh
        ? "电子邮件"
        : "Email"
      : reminder.deliveryMode === "web_push"
        ? isZh
          ? "浏览器通知"
          : "Browser notification"
        : isZh
          ? "浏览器通知 · 邮件备用"
          : "Browser notification · Email backup";
  const count = reminder.destinationIds.length;
  if (count === 0) return channel;
  return isZh
    ? `${channel} · ${String(count)} 个已保存渠道`
    : `${channel} · ${String(count)} saved destination${count === 1 ? "" : "s"}`;
}

export function ReminderReview({
  actionData,
  locale,
  pending,
  turnstileSiteKey,
  useLocalTurnstileBypass,
}: {
  readonly actionData: ReviewComposerActionData;
  readonly locale: AppLocale;
  readonly pending: boolean;
  readonly turnstileSiteKey: string;
  readonly useLocalTurnstileBypass: boolean;
}) {
  const isZh = locale === "zh-CN";
  const t = (english: string, chinese: string) => (isZh ? chinese : english);
  const { reminder } = actionData;

  return (
    <section className={styles.review} aria-labelledby="review-title">
      <p className={styles.step}>{t("Review exact time", "核对准确时间")}</p>
      <h2 id="review-title">{t("Confirm this reminder", "确认此提醒")}</h2>
      <dl className={styles.reviewGrid}>
        <div>
          <dt>{t("Reminder", "提醒事项")}</dt>
          <dd>{reminder.title}</dd>
        </div>
        <div>
          <dt>{t("Local time", "当地时间")}</dt>
          <dd className={styles.primaryTime}>{reminder.review.local}</dd>
        </div>
        <div>
          <dt>{t("Time zone", "时区")}</dt>
          <dd>{reminder.review.timeZone}</dd>
        </div>
        <div>
          <dt>{t("Universal time", "协调世界时")}</dt>
          <dd>
            {isZh
              ? `${new Intl.DateTimeFormat("zh-CN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                  timeZone: "UTC",
                }).format(new Date(reminder.schedule.resolvedUtc))} UTC`
              : reminder.review.utc}
          </dd>
        </div>
        <div>
          <dt>{t("Delivery", "投递方式")}</dt>
          <dd>{deliveryLabel(reminder, locale)}</dd>
        </div>
        {reminder.recurrence === null ||
        reminder.recurrence === undefined ? null : (
          <div>
            <dt>{t("Repeats", "重复规则")}</dt>
            <dd>{recurrenceLabel(reminder.recurrence, locale)}</dd>
          </div>
        )}
      </dl>
      <CalendarExportForm
        calendar={{ title: reminder.title, schedule: reminder.schedule }}
        locale={locale}
      />
      <Form method="post" className={styles.reviewForm}>
        <HiddenDraft reminder={reminder} />
        <TurnstileField
          siteKey={turnstileSiteKey}
          useLocalBypass={useLocalTurnstileBypass}
          fieldError={actionData.securityError}
          locale={locale}
        />
        <div className={styles.confirmActions}>
          <ActionButton
            name="intent"
            value="create"
            state={pending ? "pending" : "idle"}
            pendingLabel={t("Creating reminder…", "正在创建提醒…")}
          >
            {t("Create reminder", "创建提醒")}
          </ActionButton>
          <button
            className={styles.secondaryButton}
            type="submit"
            name="intent"
            value="edit"
            disabled={pending}
          >
            {t("Edit details", "修改详情")}
          </button>
        </div>
      </Form>
    </section>
  );
}
