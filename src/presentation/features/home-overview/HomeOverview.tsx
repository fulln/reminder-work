import { useState } from "react";

import type { HomeOverviewCopy } from "./home-overview-copy.server";
import styles from "./HomeOverview.module.css";

const skillReleaseUrl =
  "https://github.com/fulln/reminder-work/releases/tag/reminders-work-calendar-v0.1.0";
const skillSourceUrl = "https://github.com/fulln/reminder-work";
const skillInstallCommand =
  "npx skills add https://github.com/fulln/reminder-work/tree/main/plugins/reminders-work/skills/calendar-link -g -a codex claude-code -y";

export function HomeOverview({ copy }: { readonly copy: HomeOverviewCopy }) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  const copySkillInstallCommand = async () => {
    try {
      await navigator.clipboard.writeText(skillInstallCommand);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <div className={styles.overview}>
      <section
        className={styles.installSection}
        id="install"
        aria-labelledby="install-title"
      >
        <div className={styles.sectionHeading}>
          <p className="eyebrow">{copy.installEyebrow}</p>
          <h2 id="install-title">{copy.installTitle}</h2>
          <p>{copy.installSubtitle}</p>
        </div>

        <div className={styles.installGrid}>
          <article
            className={`${styles.installCard ?? ""} ${styles.skillCard ?? ""}`}
          >
            <div className={styles.cardTopline}>
              <span>Claude Code · Codex</span>
              <span className={styles.available}>{copy.skillBadge}</span>
            </div>
            <h3>Reminders.work Skill</h3>
            <p>{copy.skillDesc}</p>
            <div className={styles.skillInstall}>
              <div className={styles.skillInstallCopy}>
                <div className={styles.skillCommand}>
                  <span aria-hidden="true">$</span>
                  <code>{skillInstallCommand}</code>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void copySkillInstallCommand();
                  }}
                >
                  {copyStatus === "copied"
                    ? copy.copied
                    : copyStatus === "failed"
                      ? copy.copyFailed
                      : copy.copyInstall}
                </button>
              </div>
              <span aria-live="polite">
                {copyStatus === "copied" ? copy.copiedHint : copy.installHint}
              </span>
            </div>
            <div className={styles.cardLinks}>
              <a href={skillReleaseUrl}>{copy.downloadSkill}</a>
              <a href={skillSourceUrl}>{copy.viewSource}</a>
            </div>
          </article>

          <article className={styles.installCard}>
            <div className={styles.cardTopline}>
              <span>Chrome · Edge · Userscript</span>
              <span className={styles.available}>{copy.available}</span>
            </div>
            <h3>{copy.browserTitle}</h3>
            <p>{copy.browserDesc}</p>
            <a href="/reminders-work-ai-helper-chrome.zip" download>
              {copy.downloadExtension}
            </a>
          </article>

          <article className={styles.installCard}>
            <div className={styles.cardTopline}>
              <span>reminders.work/import</span>
              <span className={styles.available}>{copy.available}</span>
            </div>
            <h3>{copy.hostedTitle}</h3>
            <p>{copy.hostedDesc}</p>
            <a href={copy.importHref}>{copy.openWeb}</a>
          </article>
        </div>
      </section>

      <section
        className={styles.flowSection}
        id="how-it-works"
        aria-labelledby="flow-title"
      >
        <div className={styles.sectionHeading}>
          <p className="eyebrow">{copy.flowEyebrow}</p>
          <h2 id="flow-title">{copy.flowTitle}</h2>
        </div>
        <ol className={styles.steps}>
          {copy.steps.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className={styles.sharingSection}
        id="calendar-sharing"
        aria-labelledby="sharing-title"
      >
        <div className={styles.sectionHeading}>
          <p className="eyebrow">{copy.sharingEyebrow}</p>
          <h2 id="sharing-title">{copy.sharingTitle}</h2>
          <p>{copy.sharingDesc}</p>
        </div>
        <a className={styles.sharingCta} href={copy.importHref}>
          {copy.sharingCta}
        </a>
      </section>

      <section
        className={styles.outputSection}
        id="features"
        aria-labelledby="output-title"
      >
        <div className={styles.outputCopy}>
          <p className="eyebrow">{copy.outputEyebrow}</p>
          <h2 id="output-title">{copy.outputTitle}</h2>
          <p>{copy.outputDesc}</p>
          <ul>
            {copy.outputBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div
          className={styles.linkArtifact}
          aria-label={copy.artifactAriaLabel}
        >
          <span className={styles.artifactLabel}>{copy.artifactLabel}</span>
          <code>
            https://reminders.work/import?url=https%3A%2F%2Freminders.work%2Ffeed%2Fcal_tokyo.ics
          </code>
          <div className={styles.artifactStatus}>
            <span>✓ {copy.artifactCopied}</span>
            <span>{copy.artifactReady}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
