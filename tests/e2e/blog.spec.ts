import { expect, test } from "@playwright/test";

test("blog index groups cities by travel window with photo cards", async ({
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
  expect(html).toContain("/images/blog/tokyo/cover.webp");
  expect(html).toContain("New Year 2027");
  expect(html).toContain("Cherry Blossom 2027");

  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "New Year 2027", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      level: 2,
      name: "Lunar New Year 2027",
      exact: true,
    }),
  ).toBeVisible();

  const cities = page.locator("ol li h3");
  await expect(cities).toHaveCount(12);
  await expect(cities.first()).toHaveText(/Naha|Okinawa|冲绳|那霸/);
  await expect(cities.last()).toHaveText(/Sapporo|Otaru|札幌|小樽/);

  const covers = page.locator('img[src*="/images/blog/"][src$="/cover.webp"]');
  await expect(covers).toHaveCount(12);
  for (const img of await covers.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(async () =>
        img.evaluate((node) => {
          const image = node as HTMLImageElement;
          return image.complete && image.naturalWidth > 0;
        }),
      )
      .toBe(true);
  }

  await page.getByRole("link", { name: "Japan", exact: true }).click();
  await expect(page).toHaveURL(/country=JP/);
  await page.getByRole("link", { name: "Kansai", exact: true }).click();
  await expect(page).toHaveURL(/region=kansai/);
  await expect(
    page.getByRole("heading", { level: 3, name: "Osaka" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 3, name: "Kyoto" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 3, name: "Tokyo" }),
  ).toHaveCount(0);
});

test("city guide exposes hero photo, timelines, and Apple Calendar links", async ({
  page,
  request,
}) => {
  const english = await (await request.get("/blog/kyoto")).text();
  const chinese = await (await request.get("/zh/blog/kyoto")).text();

  expect(english).toContain('property="og:type" content="article"');
  expect(english).toContain("application/ld+json");
  expect(english).toContain('"@type":"Article"');
  expect(english).toContain("BreadcrumbList");
  expect(english).toContain("/images/blog/kyoto/hero.webp");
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
  await expect(page.locator('img[src$="/hero.webp"]')).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: /itinerary timeline/i }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: /booking reminders/i }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("link", {
        name: /Add to Apple Calendar \/ Reminders for Jan 1, 2027/,
      })
      .first(),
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
  expect(html).toContain("出行");
  expect(html).toContain("2027 元旦");
  expect(html).toContain("/images/blog/tokyo/cover.webp");
});
