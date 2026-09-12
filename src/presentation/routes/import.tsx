import { useLocation } from "react-router";

import { readAuthSessionToken } from "../auth-session.server";
import { IcsImporter } from "../features/ics-import/IcsImporter";
import { applicationServicesContext } from "../server-context";
import { SiteHeader } from "../ui/SiteHeader";
import type { Route } from "./+types/import";
import { bilingualMeta, localeFromPathname } from "../i18n";
import { importGuideCopy } from "./import-guide.server";
import styles from "./import.module.css";

export function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  return { guide: importGuideCopy[locale] };
}

export async function action({ request, context }: Route.ActionArgs) {
  const services = context.get(applicationServicesContext);
  const isZh = localeFromPathname(new URL(request.url).pathname) === "zh-CN";
  const sessionToken = readAuthSessionToken(request.headers.get("cookie"));
  const session =
    sessionToken === null
      ? null
      : await services.auth.validateSession(sessionToken).catch(() => null);

  if (session === null) {
    return {
      ok: false,
      error: {
        code: "AUTH_REQUIRED",
        message: isZh
          ? "需要登录后才能生成实时同步订阅。"
          : "Sign in is required to generate a live sync subscription.",
      },
    };
  }

  const formData = await request.formData();
  const nameValue = formData.get("name");
  const name =
    typeof nameValue === "string" && nameValue !== ""
      ? nameValue
      : isZh
        ? "导入的日历"
        : "Imported Calendar";
  const icsContentValue = formData.get("icsContent");
  const icsContent = typeof icsContentValue === "string" ? icsContentValue : "";

  if (!icsContent.trim()) {
    return {
      ok: false,
      error: {
        code: "EMPTY_CONTENT",
        message: isZh ? "请提供 ICS 内容。" : "ICS content is required",
      },
    };
  }

  return services.createHostedIcsFeed(name, icsContent, session.user.id);
}

export function meta({ location }: { location?: { pathname?: string } }) {
  const locale = localeFromPathname(location?.pathname ?? "/");
  return [
    ...bilingualMeta({
      locale,
      title: {
        en: "Import an ICS File & Share a Calendar | Reminders.work",
        "zh-CN": "ICS 导入、日程分享与旅途分享工具 — Reminders.work",
      },
      description: {
        en: "Import an iCalendar (.ics) file, review events and tasks, then create one calendar link to subscribe to or share with a group.",
        "zh-CN":
          "在线导入或解析 .ics 日历文件，检查日程与待办，再生成适合日程分享、旅途分享和多人行程同步的共享日历链接。",
      },
      englishPath: "/import",
      chinesePath: "/zh/import",
    }),
    {
      name: "keywords",
      content:
        locale === "zh-CN"
          ? "ics导入, 日程分享, 旅途分享, 行程分享, 共享日历, 多人行程同步, 手机日历导入, ics解析"
          : "ics importer, schedule sharing, trip sharing, itinerary sharing, shared calendar, group itinerary sync, calendar import",
    },
  ];
}

export default function ImportRoute({ loaderData }: Route.ComponentProps) {
  const location = useLocation();
  const isZh = localeFromPathname(location.pathname) === "zh-CN";
  const locale = isZh ? "zh-CN" : "en";

  return (
    <main id="main-content" className="landing-shell">
      <SiteHeader
        locale={locale}
        utilityLink={{
          href: `${isZh ? "/import" : "/zh/import"}${location.search}${location.hash}`,
          label: isZh ? "English" : "中文",
          hrefLang: isZh ? "en" : "zh-CN",
        }}
      />
      <IcsImporter locale={locale} />
      <section
        className={styles.guide}
        aria-labelledby="calendar-sharing-guide"
      >
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{loaderData.guide.eyebrow}</p>
          <h2 id="calendar-sharing-guide">{loaderData.guide.title}</h2>
          <p>{loaderData.guide.description}</p>
        </div>

        <p className={styles.example}>{loaderData.guide.example}</p>
      </section>
    </main>
  );
}
