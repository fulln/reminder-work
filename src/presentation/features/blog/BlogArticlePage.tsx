import { findBlogCountry, findBlogRegion } from "../../../content/blog/regions";
import { findTravelWindow } from "../../../content/blog/travel-windows";
import type { BlogUiCopy } from "../../../content/blog/ui-copy";
import {
  localized,
  type BlogLocale,
  type CityGuide,
  type GuidePhoto,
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

function PhotoCredit({
  photo,
  label,
}: {
  readonly photo: GuidePhoto;
  readonly label: string;
}) {
  return (
    <p className={styles.photoCredit}>
      {label}:{" "}
      <a href={photo.credit.url} rel="noopener noreferrer">
        {photo.credit.photographer}
      </a>
      {` · ${photo.credit.license}`}
    </p>
  );
}

function ScenicBreak({
  photo,
  locale,
  label,
}: {
  readonly photo: GuidePhoto;
  readonly locale: BlogLocale;
  readonly label: string;
}) {
  return (
    <figure className={styles.scenicBreak}>
      <img
        src={photo.src}
        alt={localized(photo.alt, locale)}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
      />
      <figcaption>
        <PhotoCredit photo={photo} label={label} />
      </figcaption>
    </figure>
  );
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
  const travelWindow = findTravelWindow(guide.travelWindowId);
  const peerHref = isZh ? `/blog/${guide.slug}` : `/zh/blog/${guide.slug}`;
  const calendarPath = cityCalendarPath(guide.slug, locale);
  const appleCalendarHref = toWebcalUrl(
    `https://reminders.work${calendarPath}`,
  );
  const tipSections = [
    guide.sections.newYearTips,
    guide.sections.itineraryTips,
    guide.sections.pitfalls,
  ];
  const hero = guide.photos.hero;
  const windowLabel = travelWindow
    ? localized(travelWindow.shortLabel, locale)
    : guide.calendar.anchorDate;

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
            {travelWindow ? (
              <li>
                <a href={blogBase}>{localized(travelWindow.name, locale)}</a>
                <span aria-hidden="true"> /</span>
              </li>
            ) : null}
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

        <figure className={styles.heroBanner}>
          <img
            src={hero.src}
            alt={localized(hero.alt, locale)}
            width={hero.width}
            height={hero.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>
            <PhotoCredit photo={hero} label={copy.photoCreditLabel} />
          </figcaption>
        </figure>

        <div className={styles.articlePills}>
          <span className={styles.datePill}>{windowLabel}</span>
          {region ? (
            <span className={styles.regionPill}>
              {localized(region.name, locale)}
            </span>
          ) : null}
        </div>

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
          {travelWindow ? (
            <li>
              <strong>{copy.metaWindow}</strong>
              <span>{localized(travelWindow.name, locale)}</span>
            </li>
          ) : null}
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

        <ScenicBreak
          photo={guide.photos.scenic}
          locale={locale}
          label={copy.photoCreditLabel}
        />

        <section aria-labelledby="itinerary-timeline">
          <h2 id="itinerary-timeline">{copy.daysHeading}</h2>
          <ol className={styles.milestones}>
            {guide.days.map((day) => (
              <li key={day.date}>
                <strong>
                  {day.date} · {localized(day.title, locale)}
                </strong>
                <p>{localized(day.summary, locale)}</p>
                <ul>
                  {day.stops.map((stop) => (
                    <li key={stop.en}>{localized(stop, locale)}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="booking-timeline">
          <h2 id="booking-timeline">{copy.bookingTimelineHeading}</h2>
          <p>{localized(guide.sections.bookingReminders.body, locale)}</p>
          <ol className={styles.milestones}>
            {guide.calendar.todos.map((todo) => (
              <li key={todo.id}>
                <strong>{todo.dueLocal.slice(0, 10)}</strong>
                <p>
                  <span className={styles.timelineTitle}>
                    {localized(todo.summary, locale)}
                  </span>
                  {localized(todo.description, locale)}
                </p>
              </li>
            ))}
          </ol>
          <div className={styles.timelineCta}>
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
        </section>

        {tipSections.map((section) => (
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
                  <a
                    className={styles.relatedCard}
                    href={`${blogBase}/${item.slug}`}
                  >
                    <img
                      src={item.photos.cover.src}
                      alt={localized(item.photos.cover.alt, locale)}
                      width={item.photos.cover.width}
                      height={item.photos.cover.height}
                      loading="lazy"
                      decoding="async"
                    />
                    <span>{localized(item.city, locale)}</span>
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
