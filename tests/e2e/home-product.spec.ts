import { expect, test } from "@playwright/test";

test("presents the calendar service across the skill, browser, and web", async ({
  page,
}) => {
  await page.goto("/zh");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "把聊好的安排变成可订阅的日程分享与旅途分享链接。",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 3, name: "Reminders.work Skill" }),
  ).toBeVisible();
  await expect(page.locator("#install article")).toHaveCount(3);
  await expect(page.getByText("计划上架")).toHaveCount(0);
  await expect(page.getByText("商店版本仍在筹备")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "下载 Calendar Skill v0.1.0" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/fulln/reminder-work/releases/tag/reminders-work-calendar-v0.1.0",
  );
  await expect(
    page.getByRole("link", { name: "查看 GitHub 源码" }),
  ).toHaveAttribute("href", "https://github.com/fulln/reminder-work");
  await expect(
    page.getByRole("link", { name: "安装 Chrome / Edge 插件" }),
  ).toHaveAttribute("href", "/reminders-work-ai-helper-chrome.zip");
  await expect(
    page.getByRole("link", { name: "安装油猴脚本", exact: true }).first(),
  ).toHaveAttribute("href", "/reminders-work.user.js");
  await expect(page.locator(".hero-actions > a")).toHaveCount(4);
  const productNavigation = page.getByRole("navigation", { name: "产品导航" });
  await expect(productNavigation.getByRole("link")).toHaveCount(7);
  await expect(productNavigation).toContainText("在线提醒");
  await expect(productNavigation).toContainText("X关注冷却计时");
  await expect(productNavigation).toContainText("邮箱提醒");
  await expect(
    page.locator('header a[href="https://x.com/fulln16"]'),
  ).toBeVisible();
  await expect(productNavigation).toContainText("周期提醒");
  await expect(productNavigation).toContainText("跟进提醒");
  await expect(productNavigation).toContainText("日历同步");
  await expect(productNavigation).toContainText("博客");
  await expect(page.getByRole("navigation", { name: "产品选项" })).toHaveCount(
    0,
  );
  await expect(
    page.locator('footer a[href="https://github.com/fulln/reminder-work"]'),
  ).toHaveText("GitHub");
  await expect(page.locator(".composer-toolbar strong")).toContainText(
    "获取日历链接",
  );
  await expect(page.locator(".url-copy-result strong")).toHaveText(
    "日历链接已复制",
  );
  await expect(page.locator(".composer-input")).toHaveText(
    "东京周末行程已确认",
  );
  const productDemo = page.getByRole("link", { name: "AI 输入框工具预览" });
  await expect(productDemo).toHaveAttribute("href", "/zh/import");
  await expect(
    page.getByText("你最终拿到的是一个真正可用的日历 URL。"),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "日程分享、旅途分享和多人行程同步，一条日历链接就够。",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "创建日程分享或旅途分享链接" }),
  ).toHaveAttribute("href", "/zh/import");
  await expect(page.getByText("兼容范围")).toHaveCount(0);
  await expect(page.getByText("可选附加能力")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "产品能力" })).toHaveCount(0);
});

test("copies the cross-agent skill install command", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: (value: string) => {
          (
            window as Window & { __copiedSkillInstallCommand?: string }
          ).__copiedSkillInstallCommand = value;
          return Promise.resolve();
        },
      },
    });
  });
  await page.goto("/zh");

  await page.getByRole("button", { name: "一键复制安装" }).click();

  await expect(page.getByRole("button", { name: "已复制" })).toBeVisible();
  await expect(
    page.getByText("安装命令已复制，请粘贴到终端运行。"),
  ).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (window as Window & { __copiedSkillInstallCommand?: string })
            .__copiedSkillInstallCommand,
      ),
    )
    .toBe(
      "npx skills add https://github.com/fulln/reminder-work/tree/main/plugins/reminders-work/skills/calendar-link -g -a codex claude-code -y",
    );
});

test("serves product metadata and a social preview", async ({ request }) => {
  const englishHtml = await (await request.get("/")).text();
  const chineseHtml = await (await request.get("/zh")).text();
  const chineseImportHtml = await (await request.get("/zh/import")).text();

  expect(englishHtml).toContain(
    "Shared Calendar Links for Trips &amp; Schedules | Reminders.work",
  );
  expect(englishHtml).toContain(
    "Turn finalized trips, events, and team plans into one calendar link",
  );
  expect(englishHtml).toContain('type="application/ld+json"');
  expect(englishHtml).toContain('"@type":"SoftwareApplication"');
  expect(chineseHtml).toContain("日程分享与旅途分享日历链接 — Reminders.work");
  expect(chineseHtml).toContain("日程分享、旅途分享和多人行程同步");
  expect(chineseImportHtml).toContain(
    "ICS 导入、日程分享与旅途分享工具 — Reminders.work",
  );
  expect(chineseImportHtml).toContain(
    "日程分享、旅途分享和多人行程同步的共享日历链接",
  );
  expect(chineseImportHtml).toContain("导入 ICS 后，检查清楚再分享给同行人");
  expect(englishHtml).toContain('property="og:image"');
  expect(englishHtml).toContain("https://reminders.work/og.png");
  expect(englishHtml).toContain('name="twitter:card"');
});

test("translates the complete product overview after switching to Chinese", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "中文" }).click();

  await expect(page).toHaveURL(/\/zh$/u);
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "从 Skill、浏览器或网页进入，用的是同一项日历服务。",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 3, name: "Reminders.work Skill" }),
  ).toBeVisible();
  await expect(page.locator("#install article")).toHaveCount(3);
  await expect(page.getByText("v0.1.0 已发布")).toBeVisible();
  await expect(page.getByText("Choose how you use it")).toHaveCount(0);
  await expect(page.getByText("Browser extension")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "下载 Chrome / Edge 扩展" }),
  ).toBeVisible();
});

test("keeps the public header identical across Chinese product pages", async ({
  page,
}) => {
  const paths = [
    "/zh",
    "/zh/import",
    "/zh/blog",
    "/zh/about",
    "/zh/privacy",
    "/zh/contact",
    "/zh/online-reminder",
    "/zh/x-follow-reminder",
  ];
  const expectedNavigation = [
    "在线提醒",
    "X关注冷却计时",
    "邮箱提醒",
    "周期提醒",
    "跟进提醒",
    "日历同步",
    "博客",
  ];
  let expectedSize: { height: number; width: number } | null = null;

  for (const path of paths) {
    await page.goto(path);
    const header = page.locator("header.site-header");
    const navigation = header.locator('nav[aria-label="产品导航"]');
    await expect(navigation.locator(":scope > a")).toHaveText(
      expectedNavigation,
    );
    await expect(
      navigation.locator('a[href="/zh/online-reminder"]'),
    ).toHaveText("在线提醒");
    await expect(navigation.locator('a[href="/zh/email-reminder"]')).toHaveText(
      "邮箱提醒",
    );
    await expect(header.locator('a[aria-label="English"]')).toBeAttached();

    const box = await header.boundingBox();
    expect(box).not.toBeNull();
    const size = { height: box?.height ?? 0, width: box?.width ?? 0 };
    if (expectedSize === null) {
      expectedSize = size;
      continue;
    }
    expect(Math.abs(size.width - expectedSize.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(size.height - expectedSize.height)).toBeLessThanOrEqual(1);
  }
});

test("keeps the public header identical across English product pages", async ({
  page,
}) => {
  const paths = [
    "/",
    "/import",
    "/blog",
    "/about",
    "/privacy",
    "/contact",
    "/online-reminder",
    "/x-follow-reminder",
  ];
  const expectedNavigation = [
    "Online Reminder",
    "X Cooldown",
    "Email Reminder",
    "Recurring",
    "Follow-up",
    "Calendar Sync",
    "Blog",
  ];
  let expectedSize: { height: number; width: number } | null = null;

  for (const path of paths) {
    await page.goto(path);
    const header = page.locator("header.site-header");
    const navigation = header.locator('nav[aria-label="Product"]');
    await expect(navigation.locator(":scope > a")).toHaveText(
      expectedNavigation,
    );
    await expect(navigation.locator('a[href="/online-reminder"]')).toHaveText(
      "Online Reminder",
    );
    await expect(navigation.locator('a[href="/email-reminder"]')).toHaveText(
      "Email Reminder",
    );
    await expect(header.locator('a[aria-label="中文"]')).toBeAttached();

    const box = await header.boundingBox();
    expect(box).not.toBeNull();
    const size = { height: box?.height ?? 0, width: box?.width ?? 0 };
    if (expectedSize === null) {
      expectedSize = size;
      continue;
    }
    expect(Math.abs(size.width - expectedSize.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(size.height - expectedSize.height)).toBeLessThanOrEqual(1);
  }
});
