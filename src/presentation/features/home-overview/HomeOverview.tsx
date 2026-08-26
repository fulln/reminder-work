import styles from "./HomeOverview.module.css";

const skillReleaseUrl =
  "https://github.com/fulln/reminder-work/releases/tag/reminders-work-calendar-v0.1.0";
const skillSourceUrl = "https://github.com/fulln/reminder-work";

export function HomeOverview({
  locale = "en",
}: {
  readonly locale?: "en" | "zh-CN";
}) {
  const isZh = locale === "zh-CN";

  const steps = [
    {
      number: "01",
      title: isZh ? "从常用 AI 开始" : "Start in your usual AI",
      description: isZh
        ? "在 Claude Code、Codex、ChatGPT、Claude、Gemini 或 DeepSeek 中确认行程与安排。"
        : "Finalize plans in Claude Code, Codex, ChatGPT, Claude, Gemini, or DeepSeek.",
    },
    {
      number: "02",
      title: isZh ? "交给日历服务" : "Send it to the calendar service",
      description: isZh
        ? "插件或 Skill 可直接调用；浏览器助手会显示“获取日历链接”按钮；网页版也支持上传或粘贴。"
        : "Call it from a plugin or skill, use the browser's Get calendar link button, or upload and paste on the web.",
    },
    {
      number: "03",
      title: isZh ? "粘贴 URL 给同行人" : "Share the copied URL",
      description: isZh
        ? "链接自动复制。同行人打开后即可订阅同一份日历，不用重新整理聊天记录。"
        : "The URL is copied automatically. Everyone opens it and subscribes to the same calendar—no chat archaeology required.",
    },
  ] as const;

  return (
    <div className={styles.overview}>
      <section
        className={styles.installSection}
        id="install"
        aria-labelledby="install-title"
      >
        <div className={styles.sectionHeading}>
          <p className="eyebrow">
            {isZh ? "一个产品，多种入口" : "One product, multiple entry points"}
          </p>
          <h2 id="install-title">
            {isZh
              ? "从 Skill、浏览器或网页进入，用的是同一项日历服务。"
              : "Enter through the skill, browser, or web—the calendar service is the same."}
          </h2>
          <p>
            {isZh
              ? "Skill v0.1.0、浏览器助手和网页版均已可用；商店版本仍在筹备。"
              : "Skill v0.1.0, browser helpers, and the web tool are available now; store editions remain in preparation."}
          </p>
        </div>

        <div className={styles.installGrid}>
          <article
            className={`${styles.installCard ?? ""} ${styles.primaryCard ?? ""}`}
          >
            <div className={styles.cardTopline}>
              <span>Claude Code Marketplace</span>
              <span className={styles.planned}>
                {isZh ? "计划上架" : "Planned"}
              </span>
            </div>
            <h3>{isZh ? "Claude Code 插件市场" : "Claude Code Marketplace"}</h3>
            <p>
              {isZh
                ? "让 Claude Code 在对话和工作流中直接把已确认安排交给 Reminders.work，并返回可共享的日历链接。"
                : "Let Claude Code send finalized plans to Reminders.work from a conversation or workflow and return a shareable calendar link."}
            </p>
          </article>

          <article
            className={`${styles.installCard ?? ""} ${styles.primaryCard ?? ""}`}
          >
            <div className={styles.cardTopline}>
              <span>Codex Plugin Directory</span>
              <span className={styles.planned}>
                {isZh ? "计划上架" : "Planned"}
              </span>
            </div>
            <h3>{isZh ? "Codex 插件目录" : "Codex Plugin Directory"}</h3>
            <p>
              {isZh
                ? "把日历链接生成能力装进 Codex，在任务里直接处理行程、会议和待办，不必切换页面。"
                : "Bring calendar-link generation into Codex so tasks can handle trips, meetings, and to-dos without switching pages."}
            </p>
          </article>

          <article
            className={`${styles.installCard ?? ""} ${styles.skillCard ?? ""}`}
          >
            <div className={styles.cardTopline}>
              <span>Claude Code · Codex</span>
              <span className={styles.available}>
                {isZh ? "v0.1.0 已发布" : "v0.1.0 available"}
              </span>
            </div>
            <h3>Reminders.work Skill</h3>
            <p>
              {isZh
                ? "仅提取已确认安排，生成并校验标准 .ics 日历，再交给 Reminders.work 导入。"
                : "Extract finalized plans, generate and validate a standard .ics calendar, then import it with Reminders.work."}
            </p>
            <div className={styles.cardLinks}>
              <a href={skillReleaseUrl}>
                {isZh ? "下载 Skill v0.1.0" : "Download Skill v0.1.0"}
              </a>
              <a href={skillSourceUrl}>
                {isZh ? "查看 GitHub 源码" : "View source on GitHub"}
              </a>
            </div>
          </article>

          <article className={styles.installCard}>
            <div className={styles.cardTopline}>
              <span>Chrome · Edge · Userscript</span>
              <span className={styles.available}>
                {isZh ? "现在可用" : "Available"}
              </span>
            </div>
            <h3>{isZh ? "浏览器助手" : "Browser helpers"}</h3>
            <p>
              {isZh
                ? "把“规整行程 / 获取日历链接”按钮放进 ChatGPT、Claude、Gemini 与 DeepSeek 的输入框。"
                : "Place Organize trip / Get calendar link inside ChatGPT, Claude, Gemini, and DeepSeek composer toolbars."}
            </p>
            <a href="/reminders-work-ai-helper-chrome.zip" download>
              {isZh ? "下载 Chrome / Edge 扩展" : "Download Chrome / Edge"}
            </a>
          </article>

          <article className={styles.installCard}>
            <div className={styles.cardTopline}>
              <span>reminders.work/import</span>
              <span className={styles.available}>
                {isZh ? "现在可用" : "Available"}
              </span>
            </div>
            <h3>
              {isZh ? "托管网页与日历服务" : "Hosted web and calendar service"}
            </h3>
            <p>
              {isZh
                ? "上传、粘贴或订阅 .ics，检查事件与待办，生成共享 URL；也是所有 AI 入口背后的托管服务。"
                : "Upload, paste, or subscribe to .ics, review events and tasks, and create a share URL—the hosted service behind every AI entry point."}
            </p>
            <a href={isZh ? "/zh/import" : "/import"}>
              {isZh ? "打开网页服务" : "Open the web service"}
            </a>
          </article>
        </div>
      </section>

      <section
        className={styles.flowSection}
        id="how-it-works"
        aria-labelledby="flow-title"
      >
        <div className={styles.sectionHeading}>
          <p className="eyebrow">
            {isZh
              ? "从任意入口到共享 URL"
              : "From any entry point to a share URL"}
          </p>
          <h2 id="flow-title">
            {isZh
              ? "不是另一款 AI 聊天工具，而是 AI 与日历之间的转换和托管层。"
              : "Not another AI chat tool—the conversion and hosting layer between AI and your calendar."}
          </h2>
        </div>
        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className={styles.outputSection}
        id="features"
        aria-labelledby="output-title"
      >
        <div className={styles.outputCopy}>
          <p className="eyebrow">
            {isZh ? "明确的产品产物" : "A concrete output"}
          </p>
          <h2 id="output-title">
            {isZh
              ? "你最终拿到的是一个真正可用的日历 URL。"
              : "What you get is a real, usable calendar URL."}
          </h2>
          <p>
            {isZh
              ? "不是截图，不是长文本，也不是只能自己保存的文件。这个链接指向一份托管日历，同行人可以打开、预览并订阅。"
              : "Not a screenshot, a wall of text, or a file trapped on one device. The URL points to a hosted calendar everyone can open, review, and subscribe to."}
          </p>
          <ul>
            <li>
              {isZh
                ? "保留时间、时区、地点与备注"
                : "Times, zones, places, and notes preserved"}
            </li>
            <li>
              {isZh
                ? "Apple、Google、Outlook 均可使用"
                : "Works with Apple, Google, and Outlook"}
            </li>
            <li>
              {isZh
                ? "通知默认关闭，不打扰同行人"
                : "Alerts off by default—no surprise notifications"}
            </li>
          </ul>
        </div>
        <div
          className={styles.linkArtifact}
          aria-label={isZh ? "日历共享链接示例" : "Calendar link example"}
        >
          <span className={styles.artifactLabel}>
            {isZh ? "东京周末 · 4 项安排" : "Tokyo weekend · 4 items"}
          </span>
          <code>
            https://reminders.work/import?url=https%3A%2F%2Freminders.work%2Ffeed%2Fcal_tokyo.ics
          </code>
          <div className={styles.artifactStatus}>
            <span>✓ {isZh ? "日历链接已复制" : "Calendar link copied"}</span>
            <span>{isZh ? "同行人可订阅" : "Ready for fellow travelers"}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
