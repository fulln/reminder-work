import { OnlineLoopReminderStage } from "../features/online-loop-reminder/OnlineLoopReminderStage";
import { getXFollowStageCopy } from "../features/online-loop-reminder/loop-copy.server";
import { SiteHeader } from "../ui/SiteHeader";
import { bilingualMeta, localeFromPathname } from "../i18n";
import type { Route } from "./+types/x-follow-reminder";

export function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  const { loopCopy, xFollowCopy } = getXFollowStageCopy(locale);
  return { locale, loopCopy, xFollowCopy };
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  bilingualMeta({
    locale: loaderData.locale,
    title: {
      en: loaderData.loopCopy.heading,
      "zh-CN": loaderData.loopCopy.heading,
    },
    description: {
      en: loaderData.loopCopy.reminderPlaceholder,
      "zh-CN": loaderData.loopCopy.reminderPlaceholder,
    },
    englishPath: "/x-follow-reminder",
    chinesePath: "/zh/x-follow-reminder",
  });

export default function XFollowReminderRoute({
  loaderData,
}: Route.ComponentProps) {
  const { locale, loopCopy, xFollowCopy } = loaderData;
  const isZh = locale === "zh-CN";

  return (
    <main id="main-content" className="landing-shell">
      <SiteHeader
        locale={locale}
        utilityLink={{
          href: isZh ? "/x-follow-reminder" : "/zh/x-follow-reminder",
          label: isZh ? "English" : "中文",
          hrefLang: isZh ? "en" : "zh-CN",
        }}
      />
      <OnlineLoopReminderStage
        locale={locale}
        copy={loopCopy}
        xFollowCopy={xFollowCopy}
      />
    </main>
  );
}
