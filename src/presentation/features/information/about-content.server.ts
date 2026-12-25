import type { AppLocale } from "../../i18n";

export interface AboutContent {
  readonly eyebrow: string;
  readonly heading: string;
  readonly intro: string;
  readonly sections: readonly { readonly h: string; readonly p: string }[];
}

const ABOUT_CONTENT: Record<AppLocale, AboutContent> = {
  en: {
    eyebrow: "About Reminders.work",
    heading: "Turn a finalized AI trip into a calendar everyone can use.",
    intro:
      "Reminders.work is not a trip planner. It does not reroute the journey or change dates, places, and decisions you already finalized with AI. It organizes flights, stays, meeting times, and activities from the conversation into a standard calendar and one shareable URL.",
    sections: [
      {
        h: "Why it helps",
        p: "Final travel decisions often end up scattered across long chats, screenshots, and separate messages. Manual copying can lose a time zone, address, or meeting time. Reminders.work gathers the final version into one calendar that can be reviewed, subscribed to, and shared with everyone traveling.",
      },
      {
        h: "How it works",
        p: "After installing the browser extension or userscript, an organizer button appears beside the composer in ChatGPT, Claude, Gemini, and DeepSeek. It first helps the AI produce standard RFC 5545 calendar code; when the content is ready, the same button sends it to Reminders.work for parsing and link creation. You can also upload or paste an .ics file in the web tool.",
      },
      {
        h: "You stay in control",
        p: "The helper looks only for the latest complete calendar block on the current page; it does not read or upload the entire conversation. Calendar code is sent to Reminders.work only after you click the button. You can review events and tasks before creating a link, and notifications remain optional rather than part of the default organization and sharing flow.",
      },
      {
        h: "Open format, independent service",
        p: "The result uses the open iCalendar (.ics) format for Apple Calendar, Google Calendar, and other compatible apps. Reminders.work is an independent utility and is not affiliated with OpenAI, Anthropic, Google, DeepSeek, Apple, Microsoft, or Cloudflare.",
      },
    ],
  },
  "zh-CN": {
    eyebrow: "关于 Reminders.work",
    heading: "把 AI 里已经确认的旅途，变成同行人都能使用的日历。",
    intro:
      "Reminders.work 不是旅途规划器。它不会重新安排路线，也不会改变你和 AI 已经确认的日期、地点和决定；它只把散落在对话里的航班、住宿、集合时间与活动规整成标准日历，并生成一个便于共享的 URL。",
    sections: [
      {
        h: "为什么需要它",
        p: "一次旅途的最终决定经常散落在长对话、截图和多条消息里。手动复制很容易遗漏时区、地址或集合时间。Reminders.work 把最终版本收拢到一份可以检查、订阅和转发的日历中，让同行人看到同一份安排。",
      },
      {
        h: "如何工作",
        p: "安装浏览器扩展或油猴脚本后，ChatGPT、Claude、Gemini 和 DeepSeek 的输入框旁会出现规整按钮。按钮先帮助 AI 输出标准 RFC 5545 日历代码；内容准备好后，同一个按钮会将其交给 Reminders.work 解析并生成日历链接。你也可以直接使用网页版上传或粘贴 .ics。",
      },
      {
        h: "内容由你掌控",
        p: "扩展只查找当前页面最近一段完整的日历代码，不读取或上传整段聊天记录。只有在你点击按钮后，代码才会发送到 Reminders.work。生成链接前，你仍可检查事件与待办；通知是可选的附加能力，不会默认加入旅途规整与共享流程。",
      },
      {
        h: "开放格式，独立服务",
        p: "生成结果使用开放的 iCalendar（.ics）格式，可用于 Apple 日历、Google 日历及其他兼容应用。Reminders.work 是独立运行的工具，与 OpenAI、Anthropic、Google、DeepSeek、Apple、Microsoft 或 Cloudflare 均无隶属关系。",
      },
    ],
  },
};

export function getAboutContent(locale: AppLocale): AboutContent {
  return ABOUT_CONTENT[locale];
}
