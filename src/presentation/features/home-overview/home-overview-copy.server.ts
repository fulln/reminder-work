export interface HomeOverviewCopy {
  readonly installEyebrow: string;
  readonly installTitle: string;
  readonly installSubtitle: string;
  readonly skillBadge: string;
  readonly skillDesc: string;
  readonly copied: string;
  readonly copyFailed: string;
  readonly copyInstall: string;
  readonly copiedHint: string;
  readonly installHint: string;
  readonly downloadSkill: string;
  readonly viewSource: string;
  readonly available: string;
  readonly browserTitle: string;
  readonly browserDesc: string;
  readonly downloadExtension: string;
  readonly hostedTitle: string;
  readonly hostedDesc: string;
  readonly openWeb: string;
  readonly flowEyebrow: string;
  readonly flowTitle: string;
  readonly steps: readonly {
    readonly number: string;
    readonly title: string;
    readonly description: string;
  }[];
  readonly sharingEyebrow: string;
  readonly sharingTitle: string;
  readonly sharingDesc: string;
  readonly sharingCta: string;
  readonly outputEyebrow: string;
  readonly outputTitle: string;
  readonly outputDesc: string;
  readonly outputBullets: readonly string[];
  readonly artifactAriaLabel: string;
  readonly artifactLabel: string;
  readonly artifactCopied: string;
  readonly artifactReady: string;
  readonly importHref: string;
}

const HOME_OVERVIEW_COPY: Record<"en" | "zh-CN", HomeOverviewCopy> = {
  en: {
    installEyebrow: "One product, multiple entry points",
    installTitle:
      "Enter through the skill, browser, or web—the calendar service is the same.",
    installSubtitle:
      "Skill v0.1.0, browser helpers, and the web tool are available now.",
    skillBadge: "v0.1.0 available",
    skillDesc:
      "Extract finalized plans, generate and validate a standard .ics calendar, then import it with Reminders.work.",
    copied: "Copied",
    copyFailed: "Copy failed",
    copyInstall: "Copy install command",
    copiedHint: "Install command copied. Paste it into your terminal.",
    installHint: "Installs in Codex and Claude Code",
    downloadSkill: "Download Skill v0.1.0",
    viewSource: "View source on GitHub",
    available: "Available",
    browserTitle: "Browser helpers",
    browserDesc:
      "Place Organize trip / Get calendar link inside ChatGPT, Claude, Gemini, and DeepSeek composer toolbars.",
    downloadExtension: "Download Chrome / Edge",
    hostedTitle: "Hosted web and calendar service",
    hostedDesc:
      "Upload, paste, or subscribe to .ics, review events and tasks, and create a share URL—the hosted service behind every AI entry point.",
    openWeb: "Open the web service",
    flowEyebrow: "From any entry point to a share URL",
    flowTitle:
      "Not another AI chat tool—the conversion and hosting layer between AI and your calendar.",
    steps: [
      {
        number: "01",
        title: "Start in your usual AI",
        description:
          "Finalize plans in Claude Code, Codex, ChatGPT, Claude, Gemini, or DeepSeek.",
      },
      {
        number: "02",
        title: "Send it to the calendar service",
        description:
          "Call it from a plugin or skill, use the browser's Get calendar link button, or upload and paste on the web.",
      },
      {
        number: "03",
        title: "Share the copied URL",
        description:
          "The URL is copied automatically. Everyone opens it and subscribes to the same calendar—no chat archaeology required.",
      },
    ],
    sharingEyebrow: "Sharing use cases",
    sharingTitle:
      "Schedule sharing, trip sharing, and group itinerary sync—all through one calendar link.",
    sharingDesc:
      "Share flights, hotels, meetings, deadlines, and travel tasks. Travelers or teammates can open and subscribe to the same shared calendar link.",
    sharingCta: "Create a schedule-sharing or trip-sharing link",
    outputEyebrow: "A concrete output",
    outputTitle: "What you get is a real, usable calendar URL.",
    outputDesc:
      "Not a screenshot, a wall of text, or a file trapped on one device. The URL points to a hosted calendar everyone can open, review, and subscribe to.",
    outputBullets: [
      "Times, zones, places, and notes preserved",
      "Works with Apple, Google, and Outlook",
      "Alerts off by default—no surprise notifications",
    ],
    artifactAriaLabel: "Calendar link example",
    artifactLabel: "Tokyo weekend · 4 items",
    artifactCopied: "Calendar link copied",
    artifactReady: "Ready for fellow travelers",
    importHref: "/import",
  },
  "zh-CN": {
    installEyebrow: "一个产品，多种入口",
    installTitle: "从 Skill、浏览器或网页进入，用的是同一项日历服务。",
    installSubtitle: "Skill v0.1.0、浏览器助手和网页版均已可用。",
    skillBadge: "v0.1.0 已发布",
    skillDesc:
      "仅提取已确认安排，生成并校验标准 .ics 日历，再交给 Reminders.work 导入。",
    copied: "已复制",
    copyFailed: "复制失败",
    copyInstall: "一键复制安装",
    copiedHint: "安装命令已复制，请粘贴到终端运行。",
    installHint: "同时安装到 Codex 与 Claude Code",
    downloadSkill: "下载 Skill v0.1.0",
    viewSource: "查看 GitHub 源码",
    available: "现在可用",
    browserTitle: "浏览器助手",
    browserDesc:
      "把“规整行程 / 获取日历链接”按钮放进 ChatGPT、Claude、Gemini 与 DeepSeek 的输入框。",
    downloadExtension: "下载 Chrome / Edge 扩展",
    hostedTitle: "托管网页与日历服务",
    hostedDesc:
      "上传、粘贴或订阅 .ics，检查事件与待办，生成共享 URL；也是所有 AI 入口背后的托管服务。",
    openWeb: "打开网页服务",
    flowEyebrow: "从任意入口到共享 URL",
    flowTitle: "不是另一款 AI 聊天工具，而是 AI 与日历之间的转换和托管层。",
    steps: [
      {
        number: "01",
        title: "从常用 AI 开始",
        description:
          "在 Claude Code、Codex、ChatGPT、Claude、Gemini 或 DeepSeek 中确认行程与安排。",
      },
      {
        number: "02",
        title: "交给日历服务",
        description:
          "插件或 Skill 可直接调用；浏览器助手会显示“获取日历链接”按钮；网页版也支持上传或粘贴。",
      },
      {
        number: "03",
        title: "粘贴 URL 给同行人",
        description:
          "链接自动复制。同行人打开后即可订阅同一份日历，不用重新整理聊天记录。",
      },
    ],
    sharingEyebrow: "共享场景",
    sharingTitle: "日程分享、旅途分享和多人行程同步，一条日历链接就够。",
    sharingDesc:
      "共享航班、酒店、会议、截止日期与旅行待办。同行人或团队成员打开同一个共享日历链接即可预览和订阅。",
    sharingCta: "创建日程分享或旅途分享链接",
    outputEyebrow: "明确的产品产物",
    outputTitle: "你最终拿到的是一个真正可用的日历 URL。",
    outputDesc:
      "不是截图，不是长文本，也不是只能自己保存的文件。这个链接指向一份托管日历，同行人可以打开、预览并订阅。",
    outputBullets: [
      "保留时间、时区、地点与备注",
      "Apple、Google、Outlook 均可使用",
      "通知默认关闭，不打扰同行人",
    ],
    artifactAriaLabel: "日历共享链接示例",
    artifactLabel: "东京周末 · 4 项安排",
    artifactCopied: "日历链接已复制",
    artifactReady: "同行人可订阅",
    importHref: "/zh/import",
  },
};

export function getHomeOverviewCopy(locale: "en" | "zh-CN"): HomeOverviewCopy {
  return HOME_OVERVIEW_COPY[locale];
}
