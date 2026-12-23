import { findBlogCountry, findBlogRegion } from "../../../content/blog/regions";
import type { BlogUiCopy } from "../../../content/blog/ui-copy";
import {
  localized,
  type BlogLocale,
  type CityGuide,
} from "../../../content/blog/types";
import { SiteHeader } from "../../ui/SiteHeader";
import { cityCalendarPath } from "./city-calendar-path";
import styles from "./BlogPage.module.css";

function toWebcalUrl(url: string): string {
  const trimmed = url.trim();
  if (trimmed === "") return "";
  if (trimmed.startsWith("webcal://")) return trimmed;
  return trimmed.replace(/^https?:\/\//i, "webcal://");
}

export function BlogArticlePage({
  locale,
  copy,
  guide,
  related,
}: {
  readonly locale: BlogLocale;
  readonly copy: BlogUiCopy;
  readonly guide: CityGuide;
  readonly related: readonly CityGuide[];
}) {
  const isZh = locale === "zh-CN";
  const blogBase = isZh ? "/zh/blog" : "/blog";
  const homeHref = isZh ? "/zh" : "/";
  const importHref = isZh ? "/zh/import" : "/import";
  const reminderHref = isZh ? "/zh/online-reminder" : "/online-reminder";
  const country = findBlogCountry(guide.countryCode);
  const region = findBlogRegion(guide.regionId);
  const peerHref = isZh ? `/blog/${guide.slug}` : `/zh/blog/${guide.slug}`;
  const calendarPath = cityCalendarPath(guide.slug, locale);
  const appleCalendarHref = toWebcalUrl(
    `https://reminders.work${calendarPath}`,
  );
  const sections = [
    guide.sections.newYearTips,
    guide.sections.bookingReminders,
    guide.sections.itineraryTips,
    guide.sections.pitfalls,
  ];

  return (
    <main id="main-content" className={styles.shell}>
      <SiteHeader
        locale={locale}
        utilityLink={{
          href: peerHref,
          label: isZh ? "English" : "中文",
          hrefLang: isZh ? "en" : "zh-CN",
        }}
      />
      <article className={styles.article}>
        <nav aria-label={copy.breadcrumbBlog}>
          <ol className={styles.breadcrumbs}>
            <li>
              <a href={homeHref}>{copy.breadcrumbHome}</a>
              <span aria-hidden="true"> /</span>
            </li>
            <li>
              <a href={blogBase}>{copy.breadcrumbBlog}</a>
              <span aria-hidden="true"> /</span>
            </li>
            {country ? (
              <li>
                <a href={`${blogBase}?country=${guide.countryCode}`}>
                  {localized(country.name, locale)}
                </a>
                <span aria-hidden="true"> /</span>
              </li>
            ) : null}
            {region ? (
              <li>
                <a
                  href={`${blogBase}?country=${guide.countryCode}&region=${guide.regionId}`}
                >
                  {localized(region.name, locale)}
                </a>
                <span aria-hidden="true"> /</span>
              </li>
            ) : null}
            <li aria-current="page">{localized(guide.city, locale)}</li>
          </ol>
        </nav>

        <p className="eyebrow">
          {[
            country ? localized(country.name, locale) : null,
            region ? localized(region.name, locale) : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <h1>{localized(guide.title, locale)}</h1>
        <p className={styles.lede}>{localized(guide.summary, locale)}</p>
        <p className={styles.updated}>
          {copy.updatedLabel}: {guide.updatedAt}
        </p>

        <aside className={styles.cta} aria-label={copy.appleCtaHeading}>
          <h2>{copy.appleCtaHeading}</h2>
          <p>{copy.appleCtaBody}</p>
          <div className={styles.ctaActions}>
            <a
              className={styles.ctaPrimary}
              href={appleCalendarHref}
              rel="noopener noreferrer"
            >
              {copy.appleCtaPrimary}
            </a>
            <a className={styles.ctaSecondary} href={calendarPath}>
              {copy.appleCtaDownload}
            </a>
          </div>
        </aside>

        <ul className={styles.factGrid}>
          {country ? (
            <li>
              <strong>{copy.metaCountry}</strong>
              <span>{localized(country.name, locale)}</span>
            </li>
          ) : null}
          {region ? (
            <li>
              <strong>{copy.metaRegion}</strong>
              <span>{localized(region.name, locale)}</span>
            </li>
          ) : null}
          {guide.prefecture ? (
            <li>
              <strong>{copy.metaPrefecture}</strong>
              <span>{localized(guide.prefecture, locale)}</span>
            </li>
          ) : null}
          <li>
            <strong>{copy.metaCity}</strong>
            <span>{localized(guide.city, locale)}</span>
          </li>
          <li>
            <strong>{copy.metaSeason}</strong>
            <span>{localized(guide.bestSeason, locale)}</span>
          </li>
          <li>
            <strong>{copy.metaBooking}</strong>
            <span>{localized(guide.bookingWindow, locale)}</span>
          </li>
          <li>
            <strong>{copy.metaDuration}</strong>
            <span>{localized(guide.tripDuration, locale)}</span>
          </li>
        </ul>

        <section>
          <h2>{copy.highlightsHeading}</h2>
          <ul>
            {guide.highlights.map((highlight) => (
              <li key={highlight.en}>{localized(highlight, locale)}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{copy.daysHeading}</h2>
          {guide.days.map((day) => (
            <div key={day.date}>
              <h3>
                {day.date} · {localized(day.title, locale)}
              </h3>
              <p>{localized(day.summary, locale)}</p>
              <ul>
                {day.stops.map((stop) => (
                  <li key={stop.en}>{localized(stop, locale)}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {sections.map((section) => (
          <section key={section.heading.en}>
            <h2>{localized(section.heading, locale)}</h2>
            <p>{localized(section.body, locale)}</p>
            <ul>
              {section.bullets.map((bullet) => (
                <li key={bullet.en}>{localized(bullet, locale)}</li>
              ))}
            </ul>
          </section>
        ))}

        {related.length > 0 ? (
          <section>
            <h2>{copy.relatedHeading}</h2>
            <ul className={styles.relatedList}>
              {related.map((item) => (
                <li key={item.slug}>
                  <a href={`${blogBase}/${item.slug}`}>
                    {localized(item.city, locale)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <aside className={styles.cta}>
          <h2>{copy.ctaHeading}</h2>
          <p>{copy.ctaBody}</p>
          <div className={styles.ctaActions}>
            <a className={styles.ctaPrimary} href={importHref}>
              {copy.ctaPrimary}
            </a>
            <a className={styles.ctaSecondary} href={reminderHref}>
              {copy.ctaSecondary}
            </a>
          </div>
        </aside>
      </article>
    </main>
  );
}
