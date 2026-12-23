import {
  blogCountries,
  findBlogCountry,
  findBlogRegion,
  regionsForCountry,
} from "../../../content/blog/regions";
import type { TravelWindowGuideGroup } from "../../../content/blog/catalog";
import {
  localized,
  type BlogCountryCode,
  type BlogLocale,
  type BlogRegionId,
  type CityGuide,
} from "../../../content/blog/types";
import type { BlogUiCopy } from "../../../content/blog/ui-copy";
import { SiteHeader } from "../../ui/SiteHeader";
import styles from "./BlogPage.module.css";

function GuideCard({
  guide,
  locale,
  copy,
  blogBase,
  windowLabel,
}: {
  readonly guide: CityGuide;
  readonly locale: BlogLocale;
  readonly copy: BlogUiCopy;
  readonly blogBase: string;
  readonly windowLabel: string;
}) {
  const country = findBlogCountry(guide.countryCode);
  const region = findBlogRegion(guide.regionId);
  const href = `${blogBase}/${guide.slug}`;
  const cover = guide.photos.cover;

  return (
    <li className={styles.guideCard}>
      <a className={styles.guideCoverLink} href={href}>
        <img
          className={styles.guideCover}
          src={cover.src}
          alt={localized(cover.alt, locale)}
          width={cover.width}
          height={cover.height}
          loading="lazy"
          decoding="async"
        />
      </a>
      <div className={styles.guideBody}>
        <div className={styles.guidePills}>
          <span className={styles.datePill}>{windowLabel}</span>
          {region ? (
            <span className={styles.regionPill}>
              {localized(region.name, locale)}
            </span>
          ) : null}
        </div>
        <a href={href}>
          <h3>{localized(guide.city, locale)}</h3>
        </a>
        <p className={styles.guideMeta}>
          {country ? <span>{localized(country.name, locale)}</span> : null}
          <span>{localized(guide.tripDuration, locale)}</span>
        </p>
        <p className={styles.guideSummary}>
          {localized(guide.summary, locale)}
        </p>
        <a className={styles.readLink} href={href}>
          {copy.readGuide}
        </a>
      </div>
    </li>
  );
}

export function BlogIndexPage({
  locale,
  copy,
  guideCountLabel,
  windowGroups,
  countryCode,
  regionId,
}: {
  readonly locale: BlogLocale;
  readonly copy: BlogUiCopy;
  readonly guideCountLabel: string;
  readonly windowGroups: readonly TravelWindowGuideGroup[];
  readonly countryCode?: BlogCountryCode;
  readonly regionId?: BlogRegionId;
}) {
  const isZh = locale === "zh-CN";
  const blogBase = isZh ? "/zh/blog" : "/blog";
  const availableRegions =
    countryCode === undefined ? [] : regionsForCountry(countryCode);
  const visibleGuideCount = windowGroups.reduce(
    (total, group) => total + group.guides.length,
    0,
  );

  return (
    <main id="main-content" className={styles.shell}>
      <SiteHeader
        locale={locale}
        utilityLink={{
          href: isZh ? "/blog" : "/zh/blog",
          label: isZh ? "English" : "中文",
          hrefLang: isZh ? "en" : "zh-CN",
        }}
      />
      <header className={styles.hero}>
        <p className="eyebrow">{copy.indexEyebrow}</p>
        <h1>{copy.indexHeading}</h1>
        <p>{copy.indexLede}</p>
      </header>

      <section className={styles.filters} aria-label={copy.filterCountryLabel}>
        <div className={styles.filterGroup}>
          <span>{copy.filterCountryLabel}</span>
          <div className={styles.filterLinks}>
            <a
              href={blogBase}
              aria-current={countryCode === undefined ? "true" : undefined}
            >
              {copy.filterAllCountries}
            </a>
            {blogCountries.map((country) => (
              <a
                key={country.code}
                href={`${blogBase}?country=${country.code}`}
                aria-current={countryCode === country.code ? "true" : undefined}
              >
                {localized(country.name, locale)}
              </a>
            ))}
          </div>
        </div>
        {countryCode !== undefined && availableRegions.length > 0 ? (
          <div className={styles.filterGroup}>
            <span>{copy.filterRegionLabel}</span>
            <div className={styles.filterLinks}>
              <a
                href={`${blogBase}?country=${countryCode}`}
                aria-current={regionId === undefined ? "true" : undefined}
              >
                {copy.filterAllRegions}
              </a>
              {availableRegions.map((region) => (
                <a
                  key={region.id}
                  href={`${blogBase}?country=${countryCode}&region=${region.id}`}
                  aria-current={regionId === region.id ? "true" : undefined}
                >
                  {localized(region.name, locale)}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <p className={styles.guideCount}>{guideCountLabel}</p>

      {visibleGuideCount === 0 ? (
        <p className={styles.emptyState}>{copy.emptyFiltered}</p>
      ) : (
        <div className={styles.timeline} aria-label={copy.timelineLabel}>
          {windowGroups.map((group) => {
            const windowName = localized(group.window.name, locale);
            const windowDate = localized(group.window.shortLabel, locale);
            return (
              <section
                className={styles.windowSection}
                key={group.window.id}
                aria-labelledby={`window-${group.window.id}`}
              >
                <header className={styles.windowHeader}>
                  <div className={styles.windowMarker} aria-hidden="true" />
                  <div>
                    <p className={styles.windowDate}>{windowDate}</p>
                    <h2 id={`window-${group.window.id}`}>{windowName}</h2>
                    <p className={styles.windowDescription}>
                      {localized(group.window.description, locale)}
                    </p>
                  </div>
                </header>

                {group.guides.length === 0 ? (
                  <div className={styles.upcomingCard}>
                    <strong>{copy.upcomingWindow}</strong>
                    <p>{copy.upcomingWindowBody}</p>
                  </div>
                ) : (
                  <ol className={styles.guideList}>
                    {group.guides.map((guide) => (
                      <GuideCard
                        key={guide.slug}
                        guide={guide}
                        locale={locale}
                        copy={copy}
                        blogBase={blogBase}
                        windowLabel={windowDate}
                      />
                    ))}
                  </ol>
                )}
              </section>
            );
          })}
        </div>
      )}
    </main>
  );
}
