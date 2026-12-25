import { Fragment } from "react";

import { SiteHeader } from "../ui/SiteHeader";
import { getAboutContent } from "../features/information/about-content.server";
import styles from "../features/information/InformationPage.module.css";
import type { Route } from "./+types/about";
import { bilingualMeta, localeFromPathname } from "../i18n";

export function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  return { locale, content: getAboutContent(locale) };
}

export const meta: Route.MetaFunction = ({ location }) =>
  bilingualMeta({
    locale: localeFromPathname(location.pathname),
    title: { en: "About — Reminders.work", "zh-CN": "关于 — Reminders.work" },
    description: {
      en: "Learn how Reminders.work turns finalized travel details from ChatGPT, Claude, Gemini, or DeepSeek into a reviewable, shareable calendar URL.",
      "zh-CN":
        "了解 Reminders.work 如何把 ChatGPT、Claude、Gemini 或 DeepSeek 中已经确认的旅途信息规整成可检查、可共享的日历 URL。",
    },
    englishPath: "/about",
    chinesePath: "/zh/about",
  });

export default function AboutRoute({ loaderData }: Route.ComponentProps) {
  const { locale, content } = loaderData;
  const isZh = locale === "zh-CN";

  return (
    <main id="main-content" className={styles.shell}>
      <SiteHeader
        locale={locale}
        utilityLink={{
          href: isZh ? "/about" : "/zh/about",
          label: isZh ? "English" : "中文",
          hrefLang: isZh ? "en" : "zh-CN",
        }}
      />
      <article className={styles.article}>
        <p className="eyebrow">{content.eyebrow}</p>
        <h1>{content.heading}</h1>
        <p>{content.intro}</p>
        {content.sections.map((section) => (
          <Fragment key={section.h}>
            <h2>{section.h}</h2>
            <p>{section.p}</p>
          </Fragment>
        ))}
      </article>
    </main>
  );
}
