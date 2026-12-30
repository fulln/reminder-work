import type { ComposerActionData } from "../reminder-composer/reminder-composer-types";
import { ReminderComposer } from "../reminder-composer/ReminderComposer";
import { OnlineLoopReminderStage } from "../online-loop-reminder/OnlineLoopReminderStage";
import type { LoopStageCopy } from "../online-loop-reminder/loop-timer-state";
import type {
  CapabilityLocale,
  CapabilityPreset,
} from "../../../content/capability-presets";
import { SiteHeader } from "../../ui/SiteHeader";
import styles from "./CapabilityPage.module.css";

export function CapabilityPage({
  preset,
  locale,
  faqs,
  loopCopy,
  actionData,
}: {
  readonly preset: CapabilityPreset;
  readonly locale: CapabilityLocale;
  readonly faqs: readonly {
    readonly question: string;
    readonly answer: string;
  }[];
  readonly loopCopy?: LoopStageCopy;
  readonly actionData?: ComposerActionData;
}) {
  const content = preset.content[locale];
  const peerHref = locale === "en" ? `/zh/${preset.slug}` : `/${preset.slug}`;
  const onlineCopy =
    loopCopy === undefined
      ? undefined
      : {
          ...loopCopy,
          heading: content.heading,
          scheduledHeading: content.heading,
        };
  return (
    <main id="main-content" className="landing-shell">
      <SiteHeader
        locale={locale}
        utilityLink={{
          href: peerHref,
          label: locale === "en" ? "中文" : "English",
          hrefLang: locale === "en" ? "zh-CN" : "en",
        }}
      />
      {preset.id === "online" && onlineCopy !== undefined ? (
        <>
          <p className="hero-lede">{content.lede}</p>
          <OnlineLoopReminderStage
            preset={preset}
            locale={locale}
            copy={onlineCopy}
            actionData={actionData}
          />
        </>
      ) : (
        <section className="hero" aria-labelledby="capability-title">
          <div className="hero-copy">
            <p className="eyebrow">{content.eyebrow}</p>
            <h1 id="capability-title">{content.heading}</h1>
            <p className="hero-lede">{content.lede}</p>
            <p className={styles.example}>{content.example}</p>
            <a className={styles.languageLink} href="#reminder-composer">
              {locale === "en" ? "Create this reminder" : "创建这个提醒"}
            </a>
          </div>
          <div className="instrument" id="reminder-composer">
            <div className="instrument-head">
              <span>{locale === "en" ? "New reminder" : "新提醒"}</span>
              <span className="status-dot">
                {actionData?.stage === "review"
                  ? locale === "en"
                    ? "Review"
                    : "确认"
                  : locale === "en"
                    ? "Draft"
                    : "草稿"}
              </span>
            </div>
            <div className="composer-slot">
              <ReminderComposer
                actionData={actionData}
                preset={preset}
                locale={locale}
              />
            </div>
          </div>
        </section>
      )}
      {faqs.length > 0 ? (
        <section aria-labelledby="capability-faq-heading">
          <h2 id="capability-faq-heading">
            {locale === "en" ? "Frequently asked questions" : "常见问题"}
          </h2>
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>
      ) : null}
    </main>
  );
}
