import type { MetaDescriptor } from "react-router";

export type AppLocale = "en" | "zh-CN";

const siteOrigin = "https://reminders.work";

export function localeFromPathname(pathname: string): AppLocale {
  return pathname === "/zh" ||
    pathname === "/zh.data" ||
    pathname.startsWith("/zh/")
    ? "zh-CN"
    : "en";
}

export function bilingualMeta({
  locale,
  title,
  description,
  englishPath,
  chinesePath,
  ogType = "website",
}: {
  readonly locale: AppLocale;
  readonly title: Readonly<Record<AppLocale, string>>;
  readonly description: Readonly<Record<AppLocale, string>>;
  readonly englishPath: string;
  readonly chinesePath: string;
  readonly ogType?: "website" | "article";
}): MetaDescriptor[] {
  const canonicalPath = locale === "zh-CN" ? chinesePath : englishPath;
  const canonicalUrl = `${siteOrigin}${canonicalPath}`;
  const socialImageUrl = `${siteOrigin}/og.png`;
  return [
    { title: title[locale] },
    { name: "description", content: description[locale] },
    { property: "og:type", content: ogType },
    { property: "og:title", content: title[locale] },
    { property: "og:description", content: description[locale] },
    { property: "og:url", content: canonicalUrl },
    { property: "og:image", content: socialImageUrl },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title[locale] },
    { name: "twitter:description", content: description[locale] },
    { name: "twitter:image", content: socialImageUrl },
    {
      property: "og:locale",
      content: locale === "zh-CN" ? "zh_CN" : "en_US",
    },
    {
      property: "og:locale:alternate",
      content: locale === "zh-CN" ? "en_US" : "zh_CN",
    },
    {
      tagName: "link",
      rel: "canonical",
      href: canonicalUrl,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "en",
      href: `${siteOrigin}${englishPath}`,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "zh-CN",
      href: `${siteOrigin}${chinesePath}`,
    },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "x-default",
      href: `${siteOrigin}${englishPath}`,
    },
  ];
}
