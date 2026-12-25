import type { AppLocale } from "../../i18n";

export interface ContactContent {
  readonly eyebrow: string;
  readonly heading: string;
  readonly intro: string;
  readonly formTitle: string;
  readonly formDesc: string;
  readonly successTitle: string;
  readonly successDesc: string;
  readonly sendAnother: string;
  readonly categoryLabel: string;
  readonly categories: readonly {
    readonly value: string;
    readonly label: string;
  }[];
  readonly emailLabel: string;
  readonly emailOptional: string;
  readonly messageLabel: string;
  readonly messagePlaceholder: string;
  readonly submitting: string;
  readonly submit: string;
  readonly otherHeading: string;
  readonly otherPrefix: string;
  readonly otherSuffix: string;
}

const CONTACT_CONTENT: Record<AppLocale, ContactContent> = {
  en: {
    eyebrow: "Get in touch",
    heading: "Contact & Feedback",
    intro:
      "We appreciate your thoughts! Whether you found a bug, have an idea for a feature, or need support, share it directly below.",
    formTitle: "Send a message or feedback",
    formDesc:
      "Your message will be sent directly to the site developer/maintainer.",
    successTitle: "Feedback sent",
    successDesc: "We read every piece of feedback carefully.",
    sendAnother: "Send another message",
    categoryLabel: "Topic / Category",
    categories: [
      { value: "Feature Request", label: "Feature request / suggestion" },
      { value: "Bug Report", label: "Bug report / issue" },
      { value: "General Feedback", label: "General feedback" },
      { value: "Support / Help", label: "Support inquiry" },
      { value: "Privacy / Abuse", label: "Privacy or abuse" },
    ],
    emailLabel: "Your Email",
    emailOptional: "(optional, if you’d like a reply)",
    messageLabel: "Message / Details",
    messagePlaceholder:
      "Tell us what happened, what feature you'd love to see, or any thoughts you have...",
    submitting: "Sending...",
    submit: "Submit Feedback",
    otherHeading: "Other contact methods",
    otherPrefix: "You can also email us directly at ",
    otherSuffix: ".",
  },
  "zh-CN": {
    eyebrow: "与我们联系",
    heading: "联系与反馈",
    intro:
      "非常感谢您的宝贵建议！无论您发现了 Bug、有新功能想法，还是需要帮助，都可以在下方直接留言。",
    formTitle: "发送消息或产品建议",
    formDesc: "您的消息将直接发送给网站开发者与维护团队。",
    successTitle: "反馈已送达",
    successDesc: "感谢您的反馈！我们会认真阅读并跟进每一条留言。",
    sendAnother: "再发一条消息",
    categoryLabel: "反馈分类 / 主题",
    categories: [
      { value: "Feature Request", label: "功能建议 / 需求" },
      { value: "Bug Report", label: "缺陷报告 / 故障" },
      { value: "General Feedback", label: "常规体验反馈" },
      { value: "Support / Help", label: "支持与使用咨询" },
      { value: "Privacy / Abuse", label: "隐私或滥用举报" },
    ],
    emailLabel: "您的电子邮箱",
    emailOptional: "（选填，若希望收到回信请填写）",
    messageLabel: "留言详情 / 内容",
    messagePlaceholder: "请详细描述您遇到的问题、期望的新功能或您的任何想法……",
    submitting: "正在提交…",
    submit: "提交反馈",
    otherHeading: "其他联系方式",
    otherPrefix: "您也可以直接发送邮件至 ",
    otherSuffix: "。",
  },
};

export function getContactContent(locale: AppLocale): ContactContent {
  return CONTACT_CONTENT[locale];
}
