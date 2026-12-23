import type { MetaDescriptor } from "react-router";

import { findBlogCountry, findBlogRegion } from "../../../content/blog/regions";
import {
  localized,
  type BlogLocale,
  type CityGuide,
} from "../../../content/blog/types";
import { bilingualMeta } from "../../i18n";

const siteOrigin = "https://reminders.work";

export function blogIndexMeta(locale: BlogLocale): MetaDescriptor[] {
  const title = {
    en: "Japan Travel Guides by Season — Reminders.work Blog",
    "zh-CN": "按出行季节浏览日本旅游指南 — Reminders.work 博客",
  };
  const description = {
    en: "Browse Japan city guides by holiday and travel windows (New Year 2027 and upcoming seasons) with one-tap Apple Calendar links from Reminders.work.",
    "zh-CN":
      "按节假日与出行时间窗口浏览日本城市指南（含 2027 元旦与后续季节），并提供 Reminders.work 一键 Apple 日历链接。",
  };
  return [
    ...bilingualMeta({
      locale,
      title,
      description,
      englishPath: "/blog",
      chinesePath: "/zh/blog",
    }),
    {
      "script:ld+json": [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title[locale],
          description: description[locale],
          url: `${siteOrigin}${locale === "zh-CN" ? "/zh/blog" : "/blog"}`,
          isPartOf: {
            "@type": "WebSite",
            name: "Reminders.work",
            url: siteOrigin,
          },
        },
        blogBreadcrumbList(locale),
      ],
    },
  ];
}

export function blogArticleMeta(
  locale: BlogLocale,
  guide: CityGuide,
): MetaDescriptor[] {
  const englishPath = `/blog/${guide.slug}`;
  const chinesePath = `/zh/blog/${guide.slug}`;
  const canonicalPath = locale === "zh-CN" ? chinesePath : englishPath;
  const canonicalUrl = `${siteOrigin}${canonicalPath}`;
  const title = {
    en: `${guide.title.en} | Reminders.work`,
    "zh-CN": `${guide.title["zh-CN"]} | Reminders.work`,
  };

  const heroImageUrl = `${siteOrigin}${guide.photos.hero.src}`;

  return [
    ...bilingualMeta({
      locale,
      title,
      description: guide.metaDescription,
      englishPath,
      chinesePath,
      ogType: "article",
    }),
    { property: "og:image", content: heroImageUrl },
    { name: "twitter:image", content: heroImageUrl },
    { property: "article:published_time", content: guide.publishedAt },
    { property: "article:modified_time", content: guide.updatedAt },
    {
      "script:ld+json": [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: localized(guide.title, locale),
          description: localized(guide.metaDescription, locale),
          image: [heroImageUrl],
          datePublished: guide.publishedAt,
          dateModified: guide.updatedAt,
          inLanguage: locale === "zh-CN" ? "zh-CN" : "en",
          mainEntityOfPage: canonicalUrl,
          author: {
            "@type": "Organization",
            name: "Reminders.work",
            url: siteOrigin,
          },
          publisher: {
            "@type": "Organization",
            name: "Reminders.work",
            url: siteOrigin,
          },
          about: {
            "@type": "TouristDestination",
            name: localized(guide.city, locale),
            address: {
              "@type": "PostalAddress",
              addressLocality: localized(guide.city, locale),
              addressCountry: guide.countryCode,
            },
          },
        },
        blogBreadcrumbList(locale, guide),
      ],
    },
  ];
}

function blogBreadcrumbList(locale: BlogLocale, guide?: CityGuide) {
  const homePath = locale === "zh-CN" ? "/zh" : "/";
  const blogPath = locale === "zh-CN" ? "/zh/blog" : "/blog";
  const homeName = locale === "zh-CN" ? "首页" : "Home";
  const blogName = locale === "zh-CN" ? "博客" : "Blog";
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: homeName,
      item: `${siteOrigin}${homePath}`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: blogName,
      item: `${siteOrigin}${blogPath}`,
    },
  ];

  if (guide !== undefined) {
    const country = findBlogCountry(guide.countryCode);
    const region = findBlogRegion(guide.regionId);
    if (country !== undefined) {
      items.push({
        "@type": "ListItem",
        position: items.length + 1,
        name: localized(country.name, locale),
        item: `${siteOrigin}${blogPath}?country=${guide.countryCode}`,
      });
    }
    if (region !== undefined) {
      items.push({
        "@type": "ListItem",
        position: items.length + 1,
        name: localized(region.name, locale),
        item: `${siteOrigin}${blogPath}?country=${guide.countryCode}&region=${guide.regionId}`,
      });
    }
    items.push({
      "@type": "ListItem",
      position: items.length + 1,
      name: localized(guide.city, locale),
      item: `${siteOrigin}${locale === "zh-CN" ? `/zh/blog/${guide.slug}` : `/blog/${guide.slug}`}`,
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}
