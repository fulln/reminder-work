import { useLocation } from "react-router";

import { SiteHeader } from "../ui/SiteHeader";
import styles from "../features/information/InformationPage.module.css";
import type { Route } from "./+types/privacy";
import { bilingualMeta, localeFromPathname } from "../i18n";

export const meta: Route.MetaFunction = ({ location }) => {
  return bilingualMeta({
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
};

export default function PrivacyRoute() {
  const location = useLocation();
  const isZh = localeFromPathname(location.pathname) === "zh-CN";
  const locale = isZh ? "zh-CN" : "en";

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
        <p className="eyebrow">{isZh ? "隐私条款" : "Privacy notice"}</p>
        <h1>
          {isZh
            ? "您的提醒事项绝不会作为广告数据被售卖。"
            : "Your reminders are not advertising data."}
        </h1>
        <p className={styles.updated}>
          {isZh
            ? "最后更新：2026 年 8 月 15 日"
            : "Last updated: August 15, 2026"}
        </p>
        <p>
          {isZh
            ? "Reminders.work 仅处理安排与送达提醒所需的信息。提醒标题和收件人地址在数据库中全程加密存储，绝不会出售给广告商。"
            : "Reminders.work processes the information needed to schedule and deliver reminders. Reminder titles and recipient addresses are encrypted at rest and are not sold to advertisers."}
        </p>
        <h2>{isZh ? "我们处理的信息" : "Information we process"}</h2>
        <ul>
          <li>
            {isZh
              ? "提醒文本、排程时间、时区以及送达目的地。"
              : "Reminder text, schedule, time zone, and delivery destination."}
          </li>
          <li>
            {isZh
              ? "当您选择登录时的不透明账户会话凭据。"
              : "Opaque account sessions when you choose to sign in."}
          </li>
          <li>
            {isZh
              ? "防滥用与注重隐私保护的速率限制标识。"
              : "Abuse-prevention signals and privacy-preserving rate-limit keys."}
          </li>
          <li>
            {isZh
              ? "投递结果，如永久退信记录与垃圾邮件举报信号。"
              : "Delivery outcomes such as permanent bounces and spam complaints."}
          </li>
          <li>
            {isZh
              ? "当账户所有者选择连接时，加密存储的 Slack 与 Webhook 凭证。"
              : "Encrypted Slack and webhook destination credentials when an account owner chooses to connect them."}
          </li>
        </ul>
        <h2>{isZh ? "第三方基础设施与服务商" : "Service providers"}</h2>
        <p>
          {isZh
            ? "Cloudflare 提供全球托管、存储、机器人防护、队列调度与邮件投递服务。当您使用第三方登录时，Google 与 GitHub 会处理相应的账户认证信息。Slack 会接收投递至您关联频道的提醒内容；Webhook 接收者会获取您显式路由至其端点的提醒内容。"
            : "Cloudflare provides hosting, storage, bot protection, queues, and email delivery. Google and GitHub may process account information when you choose their sign-in options. Slack processes reminder content sent to a connected Slack channel. A webhook operator receives the reminder content you explicitly route to its endpoint."}
        </p>
        <h2>{isZh ? "广告政策" : "Advertising"}</h2>
        <p>
          {isZh
            ? "部分公开信息页面可能会加载 Google AdSense。广告代码绝不会加载在提醒管理、邮箱设置、身份验证、退订或日历页面上。"
            : "Selected public information pages may load Google AdSense. Google and its partners may use cookies or similar technologies to deliver, measure, and personalize ads where permitted. Advertising code is not loaded on reminder management, email settings, verification, unsubscribe, authentication, or calendar pages."}
        </p>
        <h2>{isZh ? "网站数据分析" : "Website analytics"}</h2>
        <p>
          {isZh
            ? "公开介绍与功能模板页面可能会使用 Google Analytics 来统计访问量以改进服务。数据分析代码不会在用户管理或包含敏感凭证的页面运行，且绝不收集提醒文本内容或收件人地址。"
            : "Public information and reminder-template pages may use Google Analytics to measure page views and improve the service. Analytics is not loaded on account, authentication, reminder management, verification, unsubscribe, email settings, or calendar pages. We do not send reminder text, recipient addresses, or access tokens as analytics event parameters."}
        </p>
        <h2>{isZh ? "接收者自主选择权" : "Recipient choices"}</h2>
        <p>
          {isZh
            ? "每封提醒邮件均包含清晰的退订链接。退订、永久退信和垃圾邮件投诉将被记录为抑制名单，彻底阻止再次联系该地址。"
            : "Every reminder email includes an unsubscribe link. Unsubscribes, permanent bounces, and spam complaints are retained as suppression records so the address is not contacted again."}
        </p>
        <h2>{isZh ? "联系我们" : "Contact"}</h2>
        <p>
          {isZh
            ? "如需查询、删除个人数据、提出隐私或防滥用请求，请发送邮件至 "
            : "For access, deletion, privacy, or abuse requests, email "}
          <a href="mailto:support@reminders.work">support@reminders.work</a>
          {isZh ? "。" : "."}
        </p>
      </article>
    </main>
  );
}
