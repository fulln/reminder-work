import type { CapabilityLocale } from "./capability-presets";

export interface CapabilityFaqItem {
  readonly question: string;
  readonly answer: string;
}

type CapabilityFaqId =
  "online" | "email" | "recurring" | "meeting" | "deadline" | "follow-up";

const englishFaqs: Record<CapabilityFaqId, readonly CapabilityFaqItem[]> = {
  online: [
    {
      question: "Is this reminder website free to use?",
      answer:
        "Yes. Reminders.work is a free reminders website for creating online reminders—no subscription and no app install.",
    },
    {
      question: "Do I need an account for online reminders?",
      answer:
        "No. Verify by email when needed and keep the secure management link to change, snooze, or cancel the reminder.",
    },
    {
      question: "Can I schedule email delivery from this page?",
      answer:
        "Yes. Switch to the scheduled alert tab to send a free email reminder at an exact local time, or stay on the loop timer for in-browser repeats.",
    },
  ],
  email: [
    {
      question: "Are free email reminders really free?",
      answer:
        "Yes. You can schedule free email reminders on Reminders.work without creating an account or installing software.",
    },
    {
      question: "How does email reminder verification work?",
      answer:
        "Before activation you review the recipient, scheduled time, and consent. Recipients keep a one-click unsubscribe that reminder creators cannot reverse.",
    },
    {
      question: "Can I cancel or reschedule an email reminder?",
      answer:
        "Yes. Use the secure management link from the confirmation email to complete, snooze, reschedule, or cancel.",
    },
  ],
  recurring: [
    {
      question: "What schedules can a recurring reminder use?",
      answer:
        "Choose daily, weekly, or monthly recurrence. The IANA time zone stays with the rule so repeats stay correct across daylight saving changes.",
    },
    {
      question: "Do recurring reminders require an app?",
      answer:
        "No. Recurring reminders are delivered by email from the web—no download and no account required to create one.",
    },
    {
      question: "How do I stop a recurring reminder?",
      answer:
        "Open the secure management link to cancel the series, or use the unsubscribe control in any reminder email.",
    },
  ],
  meeting: [
    {
      question: "What is a meeting reminder with lead time?",
      answer:
        "You schedule the meeting moment and a preparation window together—for example, 30 minutes before—so you arrive ready instead of scrambling at the start time.",
    },
    {
      question: "Can I preview the exact meeting time?",
      answer:
        "Yes. Before saving, review the exact local time and UTC conversion for the meeting reminder.",
    },
    {
      question: "Is the meeting reminder free?",
      answer:
        "Yes. Create a free meeting reminder in the browser with no account or app install.",
    },
  ],
  deadline: [
    {
      question: "Why use multiple deadline alerts?",
      answer:
        "Early checkpoints give you time to prepare. A single last-minute alert is easy to miss when the work still needs finishing.",
    },
    {
      question: "Can I mark a deadline reminder done?",
      answer:
        "Yes. The secure management link supports Done, Snooze, Reschedule, and Cancel.",
    },
  ],
  "follow-up": [
    {
      question: "How is a follow-up reminder different?",
      answer:
        "It keeps the next action visible until you acknowledge it with Done, or adjust it with Snooze or Reschedule.",
    },
    {
      question: "Can the recipient unsubscribe?",
      answer:
        "Yes. Recipients control unsubscribe from the email, and creators cannot reverse that choice.",
    },
  ],
};

const chineseFaqs: Record<CapabilityFaqId, readonly CapabilityFaqItem[]> = {
  online: [
    {
      question: "这个提醒网站免费吗？",
      answer:
        "免费。Reminders.work 是可创建在线提醒的免费提醒网站，无需订阅，也无需安装应用。",
    },
    {
      question: "创建在线提醒需要注册账号吗？",
      answer:
        "不需要。必要时通过邮箱验证，并保留安全管理链接即可修改、稍后提醒或取消。",
    },
    {
      question: "可以在这个页面安排邮件送达吗？",
      answer:
        "可以。切换到定时提醒标签页即可发送免费邮箱提醒；也可留在循环计时模式做浏览器内重复提醒。",
    },
  ],
  email: [
    {
      question: "免费邮箱提醒真的免费吗？",
      answer:
        "是的。你可以在 Reminders.work 免费安排邮箱提醒，无需注册账号或安装软件。",
    },
    {
      question: "邮箱提醒的验证如何工作？",
      answer:
        "启用前你会核对收件人、提醒时刻与授权。收件人保留一键退订，创建者无法撤销。",
    },
    {
      question: "可以取消或改期邮箱提醒吗？",
      answer: "可以。通过确认邮件中的安全管理链接完成、稍后提醒、改期或取消。",
    },
  ],
  recurring: [
    {
      question: "周期提醒支持哪些节奏？",
      answer:
        "可选择每日、每周或每月。IANA 时区与规则保存在一起，夏令时切换后仍保持正确本地时间。",
    },
    {
      question: "周期提醒需要安装应用吗？",
      answer: "不需要。通过网页创建，以邮件送达，无需下载，也无需账号。",
    },
    {
      question: "如何停止周期提醒？",
      answer: "打开安全管理链接取消整组提醒，或在任意提醒邮件中使用退订控制。",
    },
  ],
  meeting: [
    {
      question: "什么是带提前量的会议提醒？",
      answer:
        "同时安排会议开始时刻与准备窗口（例如提前 30 分钟），让你从容准备，而不是到点才匆忙应对。",
    },
    {
      question: "可以预览准确的会议时间吗？",
      answer: "可以。保存前可核对会议提醒的本地时间与 UTC 时间。",
    },
    {
      question: "会议提醒免费吗？",
      answer: "免费。在浏览器中创建会议提醒，无需账号或安装应用。",
    },
  ],
  deadline: [
    {
      question: "为什么要用多个截止日期提醒？",
      answer:
        "提前检查点给你准备时间。只靠最后一刻提醒，容易在工作尚未完成时错过。",
    },
    {
      question: "可以标记截止日期提醒已完成吗？",
      answer: "可以。安全管理链接支持完成、稍后提醒、改期和取消。",
    },
  ],
  "follow-up": [
    {
      question: "跟进提醒有什么不同？",
      answer:
        "它会持续显示下一步行动，直到你确认完成，或用稍后提醒 / 改期进行调整。",
    },
    {
      question: "收件人可以退订吗？",
      answer: "可以。收件人从邮件中控制退订，创建者无法撤销该选择。",
    },
  ],
};

export function getCapabilityFaqs(
  id: CapabilityFaqId,
  locale: CapabilityLocale,
): readonly CapabilityFaqItem[] {
  return locale === "zh-CN" ? chineseFaqs[id] : englishFaqs[id];
}
