import { expect, test } from "@playwright/test";

test("blog index lists Japan cities south to north with filters", async ({
  page,
  request,
}) => {
  const html = await (await request.get("/blog")).text();
  expect(html).toContain('rel="canonical"');
  expect(html).toContain("https://reminders.work/blog");
  expect(html).toContain('hrefLang="zh-CN"');
  expect(html).toContain("application/ld+json");
  expect(html).toContain("CollectionPage");
  expect(html).toContain("BreadcrumbList");

  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const cities = page.locator("ol li h2");
  await expect(cities).toHaveCount(12);
  await expect(cities.first()).toHaveText(/Naha|Okinawa|冲绳|那霸/);
  await expect(cities.last()).toHaveText(/Sapporo|Otaru|札幌|小樽/);

  await page.getByRole("link", { name: "Japan", exact: true }).click();
  await expect(page).toHaveURL(/country=JP/);
  await page.getByRole("link", { name: "Kansai", exact: true }).click();
  await expect(page).toHaveURL(/region=kansai/);
  await expect(
    page.getByRole("heading", { level: 2, name: "Osaka" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Kyoto" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Tokyo" }),
  ).toHaveCount(0);
});

test("city guide exposes working Apple Calendar ICS and webcal links", async ({
  page,
  request,
}) => {
  const english = await (await request.get("/blog/kyoto")).text();
  const chinese = await (await request.get("/zh/blog/kyoto")).text();

  expect(english).toContain('property="og:type" content="article"');
  expect(english).toContain("application/ld+json");
  expect(english).toContain('"@type":"Article"');
  expect(english).toContain("BreadcrumbList");
  expect(english).toContain("webcal://reminders.work/blog/kyoto/calendar.ics");
  expect(english).toContain('href="/blog/kyoto/calendar.ics"');
  expect(chinese).toContain('lang="zh-CN"');
  expect(chinese).toContain("京都");
  expect(chinese).toContain(
    "webcal://reminders.work/zh/blog/kyoto/calendar.ics",
  );
  expect(chinese).not.toBe(english);

  const icsResponse = await request.get("/blog/kyoto/calendar.ics");
  expect(icsResponse.status()).toBe(200);
  expect(icsResponse.headers()["content-type"]).toMatch(/text\/calendar/);
  const ics = await icsResponse.text();
  expect(ics).toContain("BEGIN:VCALENDAR");
  expect(ics).toContain("BEGIN:VEVENT");
  expect(ics).toContain("BEGIN:VTODO");
  expect(ics).toContain("20270101");
  expect(ics).toContain("Asia/Tokyo");

  const zhIcs = await (await request.get("/zh/blog/tokyo/calendar.ics")).text();
  expect(zhIcs).toContain("BEGIN:VCALENDAR");
  expect(zhIcs).toContain("东京");

  await page.goto("/blog/naha-okinawa");
  await expect(
    page.getByRole("link", {
      name: /Add to Apple Calendar \/ Reminders for Jan 1, 2027/,
    }),
  ).toHaveAttribute(
    "href",
    "webcal://reminders.work/blog/naha-okinawa/calendar.ics",
  );
  await page.getByRole("link", { name: "中文" }).click();
  await expect(page).toHaveURL("/zh/blog/naha-okinawa");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    /冲绳|那霸/,
  );
});

test("Chinese blog index is server-rendered with reciprocal locale links", async ({
  request,
}) => {
  const html = await (await request.get("/zh/blog")).text();
  expect(html).toContain('lang="zh-CN"');
  expect(html).toContain('rel="canonical"');
  expect(html).toContain('hrefLang="en"');
  expect(html).toContain("日本城市");
});
