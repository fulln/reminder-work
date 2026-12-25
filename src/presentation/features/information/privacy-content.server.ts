import type { AppLocale } from "../../i18n";

export interface PrivacyContent {
  readonly eyebrow: string;
  readonly heading: string;
  readonly updated: string;
  readonly intro: string;
  readonly listHeading: string;
  readonly items: readonly string[];
  readonly sections: readonly { readonly h: string; readonly p: string }[];
  readonly contactHeading: string;
  readonly contactPrefix: string;
  readonly contactSuffix: string;
}

const PRIVACY_CONTENT: Record<AppLocale, PrivacyContent> = {
  en: {
    eyebrow: "Privacy notice",
    heading: "Your reminders are not advertising data.",
    updated: "Last updated: August 15, 2026",
    intro:
      "Reminders.work processes the information needed to schedule and deliver reminders. Reminder titles and recipient addresses are encrypted at rest and are not sold to advertisers.",
    listHeading: "Information we process",
    items: [
      "Reminder text, schedule, time zone, and delivery destination.",
      "Opaque account sessions when you choose to sign in.",
      "Abuse-prevention signals and privacy-preserving rate-limit keys.",
      "Delivery outcomes such as permanent bounces and spam complaints.",
      "Encrypted Slack and webhook destination credentials when an account owner chooses to connect them.",
    ],
    sections: [
      {
        h: "Service providers",
        p: "Cloudflare provides hosting, storage, bot protection, queues, and email delivery. Google and GitHub may process account information when you choose their sign-in options. Slack processes reminder content sent to a connected Slack channel. A webhook operator receives the reminder content you explicitly route to its endpoint.",
      },
      {
        h: "Advertising",
        p: "Selected public information pages may load Google AdSense. Google and its partners may use cookies or similar technologies to deliver, measure, and personalize ads where permitted. Advertising code is not loaded on reminder management, email settings, verification, unsubscribe, authentication, or calendar pages.",
      },
      {
        h: "Website analytics",
        p: "Public information and reminder-template pages may use Google Analytics to measure page views and improve the service. Analytics is not loaded on account, authentication, reminder management, verification, unsubscribe, email settings, or calendar pages. We do not send reminder text, recipient addresses, or access tokens as analytics event parameters.",
      },
      {
        h: "Recipient choices",
        p: "Every reminder email includes an unsubscribe link. Unsubscribes, permanent bounces, and spam complaints are retained as suppression records so the address is not contacted again.",
      },
    ],
    contactHeading: "Contact",
    contactPrefix: "For access, deletion, privacy, or abuse requests, email ",
    contactSuffix: ".",
  },
  "zh-CN": {
    eyebrow: "隐私条款",
    heading: "您的提醒事项绝不会作为广告数据被售卖。",
    updated: "最后更新：2026 年 8 月 15 日",
    intro:
      "Reminders.work 仅处理安排与送达提醒所需的信息。提醒标题和收件人地址在数据库中全程加密存储，绝不会出售给广告商。",
    listHeading: "我们处理的信息",
    items: [
      "提醒文本、排程时间、时区以及送达目的地。",
      "当您选择登录时的不透明账户会话凭据。",
      "防滥用与注重隐私保护的速率限制标识。",
      "投递结果，如永久退信记录与垃圾邮件举报信号。",
      "当账户所有者选择连接时，加密存储的 Slack 与 Webhook 凭证。",
    ],
    sections: [
      {
        h: "第三方基础设施与服务商",
        p: "Cloudflare 提供全球托管、存储、机器人防护、队列调度与邮件投递服务。当您使用第三方登录时，Google 与 GitHub 会处理相应的账户认证信息。Slack 会接收投递至您关联频道的提醒内容；Webhook 接收者会获取您显式路由至其端点的提醒内容。",
      },
      {
        h: "广告政策",
        p: "部分公开信息页面可能会加载 Google AdSense。广告代码绝不会加载在提醒管理、邮箱设置、身份验证、退订或日历页面上。",
      },
      {
        h: "网站数据分析",
        p: "公开介绍与功能模板页面可能会使用 Google Analytics 来统计访问量以改进服务。数据分析代码不会在用户管理或包含敏感凭证的页面运行，且绝不收集提醒文本内容或收件人地址。",
      },
      {
        h: "接收者自主选择权",
        p: "每封提醒邮件均包含清晰的退订链接。退订、永久退信和垃圾邮件投诉将被记录为抑制名单，彻底阻止再次联系该地址。",
      },
    ],
    contactHeading: "联系我们",
    contactPrefix:
      "如需查询、删除个人数据、提出隐私或防滥用请求，请发送邮件至 ",
    contactSuffix: "。",
  },
};

export function getPrivacyContent(locale: AppLocale): PrivacyContent {
  return PRIVACY_CONTENT[locale];
}
