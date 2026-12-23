import { expect, test, type Page } from "@playwright/test";

async function expandScheduleDetails(page: Page) {
  const toggle = page.getByRole("button", { name: /Schedule details/ });

  await expect(async () => {
    if ((await toggle.getAttribute("aria-expanded")) !== "true") {
      await toggle.click();
    }

    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  }).toPass();
}

const slugs = [
  "online-reminder",
  "email-reminder",
  "recurring-reminder",
  "meeting-reminder",
  "deadline-reminder",
  "follow-up-reminder",
] as const;

for (const slug of slugs) {
  test(`${slug} has differentiated English and Chinese server content`, async ({
    page,
    request,
  }) => {
    await page.goto(`/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      page.getByRole("textbox", { name: "Reminder", exact: true }),
    ).toBeVisible();
    const english = await (await request.get(`/${slug}`)).text();
    const chinese = await (await request.get(`/zh/${slug}`)).text();
    expect(english).toContain('rel="canonical"');
    expect(english).toContain('hrefLang="zh-CN"');
    expect(chinese).toContain('lang="zh-CN"');
    expect(chinese).not.toBe(english);
  });
}

test("recurring and deadline pages expose their real controls", async ({
  page,
}, testInfo) => {
  await page.goto("/recurring-reminder");
  if (testInfo.project.name === "mobile") {
    await expandScheduleDetails(page);
  }
  await expect(page.getByLabel("Repeat schedule")).toBeVisible();
  await page.goto("/deadline-reminder");
  if (testInfo.project.name === "mobile") {
    await expandScheduleDetails(page);
  }
  await expect(
    page.getByText("Reminder lead times", { exact: true }),
  ).toBeVisible();
});

test("Chinese public pages render localized metadata and reminder controls", async ({
  page,
  request,
}) => {
  const response = await request.get("/zh");
  const html = await response.text();
  expect(html).toContain('lang="zh-CN"');
  expect(html).toContain('href="https://reminders.work/zh"');
  expect(html).toContain('hrefLang="en"');

  await page.goto("/zh/online-reminder");
  await expect(page.getByLabel("提醒事项", { exact: true })).toBeVisible();
  await expect(page.getByRole("group", { name: "通知方式" })).toBeVisible();
  await expect(page.getByRole("button", { name: "核对提醒" })).toBeVisible();
});

test("Chinese static pages are server-rendered with reciprocal locale links", async ({
  request,
}) => {
  for (const [path, expected] of [
    ["/zh/about", "把 AI 里已经确认的旅途，变成同行人都能使用的日历。"],
    ["/zh/privacy", "您的提醒事项绝不会作为广告数据被售卖。"],
    ["/zh/contact", "联系与反馈"],
    ["/zh/import", "AI 行程规整与共享"],
  ] as const) {
    const html = await (await request.get(path)).text();
    expect(html).toContain('lang="zh-CN"');
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('hrefLang="en"');
    expect(html).toContain(expected);
  }
});

test("Chinese quick create understands a common reminder sentence", async ({
  page,
}) => {
  await page.goto("/zh?alerts=1");
  await page.getByLabel("需要提醒您什么？").fill("明天上午九点提醒我发送周报");
  await page.getByRole("button", { name: "设定日期与时间" }).click();

  await expect(page.getByText(/已识别 · 智能规则/)).toBeVisible();
  await expect(page.getByText("发送周报", { exact: true })).toBeVisible();
});

test("AdSense loads only on public capability pages", async ({
  page,
  request,
}) => {
  const homepage = await (await request.get("/")).text();
  const privacy = await (await request.get("/privacy")).text();

  await page.route("https://pagead2.googlesyndication.com/**", (route) =>
    route.abort(),
  );
  await page.goto("/online-reminder");
  await expect(page.locator("#reminders-work-adsense")).toHaveAttribute(
    "src",
    /client=ca-pub-3211121736772217/,
  );
  expect(homepage).toContain("google-adsense-account");
  expect(homepage).not.toContain('id="reminders-work-adsense"');
  expect(privacy).toContain("Your reminders are not advertising data.");
  expect(privacy).not.toContain('id="reminders-work-adsense"');
});
