import {
  blogCountries,
  findBlogCountry,
  findBlogRegion,
  regionsForCountry,
} from "../../../content/blog/regions";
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

export function BlogIndexPage({
  locale,
  copy,
  guideCountLabel,
  guides,
  countryCode,
  regionId,
}: {
  readonly locale: BlogLocale;
  readonly copy: BlogUiCopy;
  readonly guideCountLabel: string;
  readonly guides: readonly CityGuide[];
  readonly countryCode?: BlogCountryCode;
  readonly regionId?: BlogRegionId;
}) {
  const isZh = locale === "zh-CN";
  const blogBase = isZh ? "/zh/blog" : "/blog";
  const availableRegions =
    countryCode === undefined ? [] : regionsForCountry(countryCode);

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

      {guides.length === 0 ? (
        <p className={styles.emptyState}>{copy.emptyFiltered}</p>
      ) : (
        <ol className={styles.guideList}>
          {guides.map((guide) => {
            const country = findBlogCountry(guide.countryCode);
            const region = findBlogRegion(guide.regionId);
            const href = `${blogBase}/${guide.slug}`;
            return (
              <li className={styles.guideCard} key={guide.slug}>
                <a href={href}>
                  <h2>{localized(guide.city, locale)}</h2>
                </a>
                <p className={styles.guideMeta}>
                  {country ? (
                    <span>{localized(country.name, locale)}</span>
                  ) : null}
                  {region ? (
                    <span>{localized(region.name, locale)}</span>
                  ) : null}
                  <span>{localized(guide.tripDuration, locale)}</span>
                </p>
                <p className={styles.guideSummary}>
                  {localized(guide.summary, locale)}
                </p>
                <a className={styles.readLink} href={href}>
                  {copy.readGuide}
                </a>
              </li>
            );
          })}
        </ol>
      )}
    </main>
  );
}
