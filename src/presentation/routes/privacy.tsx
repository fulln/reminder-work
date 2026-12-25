import { Fragment } from "react";

import { SiteHeader } from "../ui/SiteHeader";
import { getPrivacyContent } from "../features/information/privacy-content.server";
import styles from "../features/information/InformationPage.module.css";
import type { Route } from "./+types/privacy";
import { bilingualMeta, localeFromPathname } from "../i18n";

export function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  return { locale, content: getPrivacyContent(locale) };
}

export const meta: Route.MetaFunction = ({ location }) =>
  bilingualMeta({
    locale: localeFromPathname(location.pathname),
    title: {
      en: "Privacy — Reminders.work",
      "zh-CN": "隐私条款 — Reminders.work",
    },
    description: {
      en: "How Reminders.work handles reminder data, authentication, delivery, and advertising.",
      "zh-CN": "Reminders.work 如何安全处理提醒数据、用户身份验证及投递服务。",
    },
    englishPath: "/privacy",
    chinesePath: "/zh/privacy",
  });

export default function PrivacyRoute({ loaderData }: Route.ComponentProps) {
  const { locale, content } = loaderData;
  const isZh = locale === "zh-CN";

  return (
    <main id="main-content" className={styles.shell}>
      <SiteHeader
        locale={locale}
        utilityLink={{
          href: isZh ? "/privacy" : "/zh/privacy",
          label: isZh ? "English" : "中文",
          hrefLang: isZh ? "en" : "zh-CN",
        }}
      />
      <article className={styles.article}>
        <p className="eyebrow">{content.eyebrow}</p>
        <h1>{content.heading}</h1>
        <p className={styles.updated}>{content.updated}</p>
        <p>{content.intro}</p>
        <h2>{content.listHeading}</h2>
        <ul>
          {content.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {content.sections.map((section) => (
          <Fragment key={section.h}>
            <h2>{section.h}</h2>
            <p>{section.p}</p>
          </Fragment>
        ))}
        <h2>{content.contactHeading}</h2>
        <p>
          {content.contactPrefix}
          <a href="mailto:support@reminders.work">support@reminders.work</a>
          {content.contactSuffix}
        </p>
      </article>
    </main>
  );
}
