import { useLocation } from "react-router";

import { readAuthSessionToken } from "../auth-session.server";
import { IcsImporter } from "../features/ics-import/IcsImporter";
import { applicationServicesContext } from "../server-context";
import { SiteHeader } from "../ui/SiteHeader";
import type { Route } from "./+types/import";
import { bilingualMeta, localeFromPathname } from "../i18n";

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
        en: "ICS Calendar & Todo Importer — Reminders.work",
        "zh-CN": "ICS 日历与待办导入器 — Reminders.work",
      },
      description: {
        en: "Free online iCalendar (.ics) parser and importer. Extract events and to-dos and sync seamlessly with iPhone, Android Calendar, and Apple Reminders.",
        "zh-CN":
          "免费在线解析 .ics 日历文件，自动提取日程与待办清单，一键导入到 iPhone、Android 手机日历和提醒事项。",
      },
      englishPath: "/import",
      chinesePath: "/zh/import",
    }),
    {
      name: "keywords",
      content:
        locale === "zh-CN"
          ? "ics导入, 手机日历导入, ics解析, apple提醒事项导入, 日历同步, todo导入"
          : "ics importer, calendar import, parse ics, vtodo to apple reminders, webcal import",
    },
  ];
}

export default function ImportRoute() {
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
    </main>
  );
}
