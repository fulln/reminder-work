import { Form } from "react-router";

import type { ReminderView } from "../../../application/use-cases/get-reminder-view";
import type { AppLocale } from "../../i18n";
import { ActionButton } from "../../ui/ActionButton";
import { LiveCountdown } from "../reminder-composer/LiveCountdown";
import styles from "./ReminderManagement.module.css";

export function ReminderManagement({
  view,
  manageToken,
  locale = "en",
}: {
  readonly view: ReminderView;
  readonly manageToken?: string;
  readonly locale?: AppLocale;
}) {
  const terminal = view.actions.length === 0;
  const showCountdown = view.status === "active" || view.status === "snoozed";
  const deliveryState =
    view.status === "pending_verification"
      ? "Pending"
      : view.status === "active" || view.status === "snoozed"
        ? "Ready"
        : "Inactive";

  return (
    <main id="main-content" className={styles.shell}>
      <div className={styles.headerRow}>
        <p className={["eyebrow", styles.eyebrow].filter(Boolean).join(" ")}>
          Secure reminder link
        </p>
        <span className={styles.status} data-status={view.status}>
          {statusLabel(view.status)}
        </span>
      </div>
      <h1 className={styles.title}>{view.title}</h1>
      <p className={styles.time}>
        {new Date(view.schedule.resolvedUtc).toLocaleString("en", {
          dateStyle: "full",
          timeStyle: "short",
          timeZone: view.schedule.timeZone,
        })}{" "}
        · {view.schedule.timeZone}
      </p>
      {showCountdown ? (
        <LiveCountdown
          title={view.title}
          dueAt={view.schedule.resolvedUtc}
          channels={view.channels}
          manageToken={manageToken}
          locale={locale}
        />
      ) : null}
      {view.deliveryLabel === undefined ? null : (
        <section className={styles.delivery} aria-labelledby="delivery-title">
          <div className={styles.deliveryCopy}>
            <h2 id="delivery-title">Delivery</h2>
            <p>
              {view.deliveryLabel}
              {view.maskedRecipient === undefined
                ? ""
                : ` · ${view.maskedRecipient}`}
            </p>
          </div>
          <span
            className={styles.deliveryPill}
            data-state={deliveryState.toLowerCase()}
          >
            {deliveryState}
          </span>
        </section>
      )}
      {terminal ? (
        <p className={styles.terminalNote}>
          No further delivery actions are available for this reminder.
        </p>
      ) : (
        <div className={styles.actions} aria-label="Reminder actions">
          <div className={styles.primaryAction}>
            <ActionForm
              action="complete"
              version={view.version}
              label="Mark done"
            />
          </div>

          <section
            className={styles.scheduleSection}
            aria-labelledby="adjust-schedule-title"
          >
            <h2 id="adjust-schedule-title" className={styles.sectionTitle}>
              Adjust schedule
            </h2>
            <Form method="post" className={styles.scheduleRow}>
              <input type="hidden" name="intent" value="snooze" />
              <input type="hidden" name="version" value={view.version} />
              <label className={styles.control}>
                Snooze
                <select name="minutes" defaultValue="60">
                  <option value="15">15 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="1440">Tomorrow</option>
                </select>
              </label>
              <ActionButton variant="secondary">Snooze reminder</ActionButton>
            </Form>
            <Form method="post" className={styles.scheduleRow}>
              <input type="hidden" name="intent" value="reschedule" />
              <input type="hidden" name="version" value={view.version} />
              <label className={styles.control}>
                New date and time
                <input name="dateTime" type="datetime-local" required />
              </label>
              <ActionButton variant="secondary">Reschedule</ActionButton>
            </Form>
          </section>

          <div className={styles.dangerZone}>
            <ActionForm
              action="cancel"
              version={view.version}
              label="Cancel reminder"
            />
          </div>
        </div>
      )}
    </main>
  );
}

function ActionForm({
  action,
  version,
  label,
}: {
  action: "complete" | "cancel";
  version: number;
  label: string;
}) {
  return (
    <Form method="post">
      <input type="hidden" name="intent" value={action} />
      <input type="hidden" name="version" value={version} />
      <ActionButton variant={action === "cancel" ? "danger" : "primary"}>
        {label}
      </ActionButton>
    </Form>
  );
}

function statusLabel(status: ReminderView["status"]): string {
  switch (status) {
    case "pending_verification":
      return "Pending verification";
    case "cancelled":
      return "Canceled";
    case "active":
      return "Active";
    case "snoozed":
      return "Snoozed";
    case "completed":
      return "Completed";
    case "expired":
      return "Expired";
    default:
      return status;
  }
}
