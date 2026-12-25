import { useLocation } from "react-router";

import type { ComposerActionData } from "../features/reminder-composer/reminder-composer-types";
import { ReminderComposer } from "../features/reminder-composer/ReminderComposer";
import { handleComposerAction } from "../features/reminder-composer/composer-action.server";
import { HomeOverview } from "../features/home-overview/HomeOverview";
import { getHomeOverviewCopy } from "../features/home-overview/home-overview-copy.server";
import { applicationServicesContext } from "../server-context";
import { authenticatedUser } from "../require-auth.server";
import { SiteHeader } from "../ui/SiteHeader";
import { bilingualMeta, localeFromPathname } from "../i18n";
import type { Route } from "./+types/home";

const skillReleaseUrl =
  "https://github.com/fulln/reminder-work/releases/tag/reminders-work-calendar-v0.1.0";

export const meta: Route.MetaFunction = ({ location }) => {
  const locale = localeFromPathname(location.pathname);
  return [
    ...bilingualMeta({
      locale,
      title: {
        en: "Shared Calendar Links for Trips & Schedules | Reminders.work",
        "zh-CN": "日程分享与旅途分享日历链接 — Reminders.work",
      },
      description: {
        en: "Turn finalized trips, events, and team plans into one calendar link people can review, subscribe to, and share.",
        "zh-CN":
          "把 AI 中确认的行程、活动与团队安排生成可订阅的共享日历链接，用于日程分享、旅途分享和多人行程同步；支持 Skill、浏览器助手和网页版。",
      },
      englishPath: "/",
      chinesePath: "/zh",
    }),
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Reminders.work",
        url: "https://reminders.work/",
        applicationCategory: "ProductivityApplication",
        operatingSystem: "Web",
      },
    },
  ];
};

export function loader({ request }: Route.LoaderArgs) {
  const locale = localeFromPathname(new URL(request.url).pathname);
  return { overviewCopy: getHomeOverviewCopy(locale) };
}

export async function action({
  request,
  context,
}: Route.ActionArgs): Promise<ComposerActionData | null> {
  const form = await request.formData();
  const services = context.get(applicationServicesContext);
  const user = await authenticatedUser(request, services);
  return handleComposerAction(form, services, user?.id);
}

export default function Home({ loaderData, actionData }: Route.ComponentProps) {
  const location = useLocation();
  const isZh = localeFromPathname(location.pathname) === "zh-CN";
  const locale = isZh ? "zh-CN" : "en";
  const showHiddenReminder = new URLSearchParams(location.search).has("alerts");
  return (
    <main id="main-content" className="landing-shell">
      <SiteHeader
        locale={locale}
        utilityLink={{
          href: isZh ? "/" : "/zh",
          label: isZh ? "English" : "中文",
          hrefLang: isZh ? "en" : "zh-CN",
        }}
      />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            {isZh
              ? "AI Skill · 浏览器助手 · 网页工具 · 日历服务"
              : "AI skill · Browser helpers · Web tool · Calendar service"}
          </p>
          <h1 id="hero-title">
            {isZh
              ? "把聊好的安排变成可订阅的日程分享与旅途分享链接。"
              : "Turn settled plans into schedule-sharing and trip-sharing links."}
          </h1>
          <p className="hero-lede">
            {isZh
              ? "Reminders.work 不只是浏览器插件或网页版，而是一项连接 AI 与日历的共享服务。安装 Calendar Skill，或从 ChatGPT 等浏览器入口和网页工具进入，把已确认的行程与安排生成适合日程分享、旅途分享和多人同步的日历 URL。"
              : "Reminders.work is more than a browser extension or web app. It connects AI to your calendar: install the Calendar Skill, use a browser helper, or open the web tool to create a subscription URL for schedule sharing, trip sharing, and group sync."}
          </p>
          <div className="hero-actions">
            <a className="hero-primary" href={skillReleaseUrl}>
              {isZh
                ? "下载 Calendar Skill v0.1.0"
                : "Download Calendar Skill v0.1.0"}
            </a>
            <a
              className="hero-secondary"
              href="/reminders-work-ai-helper-chrome.zip"
              download
            >
              {isZh ? "安装 Chrome / Edge 插件" : "Install Chrome / Edge"}
            </a>
            <a className="hero-secondary" href="/reminders-work.user.js">
              {isZh ? "安装油猴脚本" : "Install userscript"}
            </a>
            <a
              className="hero-secondary"
              href={isZh ? "/zh/import" : "/import"}
            >
              {isZh ? "直接使用网页版" : "Use the web tool"}
            </a>
          </div>
          <ul
            className="trust-list"
            aria-label={isZh ? "产品重点" : "Product focus"}
          >
            <li>
              {isZh
                ? "一个服务，多种 AI 入口"
                : "One service across your AI tools"}
            </li>
            <li>
              {isZh
                ? "一键生成并复制日历 URL"
                : "Creates and copies one calendar URL"}
            </li>
          </ul>
        </div>

        <a
          className="instrument product-demo"
          href={isZh ? "/zh/import" : "/import"}
          aria-label={isZh ? "AI 输入框工具预览" : "AI composer tool preview"}
        >
          <div className="instrument-head">
            <span>
              {isZh ? "AI 对话 · 东京周末" : "AI chat · Tokyo weekend"}
            </span>
            <span className="status-dot">
              {isZh ? "行程已就绪" : "Trip ready"}
            </span>
          </div>
          <div className="assistant-output">
            <span className="assistant-mark">AI</span>
            <div>
              <strong>
                {isZh
                  ? "已将 4 项安排规整成日历"
                  : "4 trip details organized into a calendar"}
              </strong>
              <code>BEGIN:VCALENDAR · 4 EVENTS · END:VCALENDAR</code>
            </div>
          </div>
          <div className="composer-demo">
            <p className="composer-input">
              {isZh ? "东京周末行程已确认" : "Tokyo weekend is finalized"}
            </p>
            <div className="composer-toolbar">
              <span aria-hidden="true">＋</span>
              <span>{isZh ? "工具" : "Tools"}</span>
              <strong>▣ {isZh ? "获取日历链接" : "Get calendar link"}</strong>
            </div>
          </div>
          <div className="url-copy-result">
            <span aria-hidden="true">✓</span>
            <div>
              <strong>
                {isZh ? "日历链接已复制" : "Calendar link copied"}
              </strong>
              <code>reminders.work/import?url=…/feed/cal_tokyo.ics</code>
            </div>
          </div>
        </a>
      </section>

      <HomeOverview copy={loaderData.overviewCopy} />
      {showHiddenReminder ? (
        <section
          className="instrument hidden-reminder-tool"
          aria-label={isZh ? "提醒工具" : "Reminder tool"}
        >
          <div className="instrument-head">
            <span>{isZh ? "新建提醒" : "New reminder"}</span>
          </div>
          <div className="composer-slot">
            <ReminderComposer
              actionData={actionData ?? undefined}
              locale={locale}
            />
          </div>
        </section>
      ) : null}
    </main>
  );
}
