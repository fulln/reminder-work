import { expect, test } from "@playwright/test";

const capabilitySlugs = [
  "online-reminder",
  "email-reminder",
  "recurring-reminder",
  "meeting-reminder",
  "deadline-reminder",
  "follow-up-reminder",
] as const;

test("/settings/email returns noindex HTML for crawlers", async ({
  request,
}) => {
  const response = await request.get("/settings/email", {
    maxRedirects: 0,
  });
  // Soft wall: 200 with meta robots + X-Robots-Tag so Google can crawl the
  // URL, see noindex, and drop it (robots.txt does not Disallow /settings/).
  expect(response.status()).toBe(200);
  expect(response.headers()["x-robots-tag"]).toMatch(/noindex/i);
  const html = await response.text();
  expect(html).toMatch(/<meta[^>]+name=["']robots["'][^>]+noindex/i);
  expect(html).toContain("/auth/login?return_to=%2Fsettings%2Femail");
});

test("trailing-slash public URLs redirect to the slashless canonical", async ({
  request,
}) => {
  const response = await request.get("/recurring-reminder/", {
    maxRedirects: 0,
  });
  expect(response.status()).toBe(301);
  expect(response.headers().location).toMatch(/\/recurring-reminder$/);
});

test("sitemap lists recurring-reminder and omits settings", async ({
  request,
}) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);
  const body = await response.text();
  expect(body).toContain(
    "<loc>https://reminders.work/recurring-reminder</loc>",
  );
  expect(body).toContain(
    "<loc>https://reminders.work/zh/recurring-reminder</loc>",
  );
  expect(body).toContain("<loc>https://reminders.work/x-follow-reminder</loc>");
  expect(body).toContain(
    "<loc>https://reminders.work/zh/x-follow-reminder</loc>",
  );
  expect(body).not.toContain("/settings/");
});

test("indexable capability pages self-canonicalize without noindex", async ({
  request,
}) => {
  for (const slug of capabilitySlugs) {
    const english = await request.get(`/${slug}`);
    const chinese = await request.get(`/zh/${slug}`);
    expect(english.ok()).toBe(true);
    expect(chinese.ok()).toBe(true);

    const englishHtml = await english.text();
    const chineseHtml = await chinese.text();
    expect(english.headers()["x-robots-tag"] ?? "").not.toMatch(/noindex/i);
    expect(englishHtml).not.toMatch(
      /<meta[^>]+name=["']robots["'][^>]+noindex/i,
    );
    expect(englishHtml).toMatch(
      new RegExp(
        `<link[^>]+rel="canonical"[^>]+href="https://reminders\\.work/${slug}"|<link[^>]+href="https://reminders\\.work/${slug}"[^>]+rel="canonical"`,
      ),
    );
    expect(chineseHtml).toMatch(
      new RegExp(
        `<link[^>]+rel="canonical"[^>]+href="https://reminders\\.work/zh/${slug}"|<link[^>]+href="https://reminders\\.work/zh/${slug}"[^>]+rel="canonical"`,
      ),
    );
  }
});

test("priority opportunity pages expose sharpened English titles", async ({
  request,
}) => {
  const expectations = [
    [
      "/online-reminder",
      "Free Reminder Website — Online Reminders, No App | Reminders.work",
      "Create free online reminders on a reminder website",
      "reminders website",
    ],
    [
      "/recurring-reminder",
      "Recurring Reminder — Free Daily, Weekly &amp; Monthly | Reminders.work",
      "Set a recurring reminder that respects local time",
      "recurring reminder",
    ],
    [
      "/email-reminder",
      "Free Email Reminders — Verified Delivery, No Account | Reminders.work",
      "Send free email reminders you can trust",
      "free email reminders",
    ],
    [
      "/meeting-reminder",
      "Meeting Reminder — Free Advance Notice by Email | Reminders.work",
      "Create a meeting reminder with useful lead time",
      "meeting reminder",
    ],
  ] as const;

  for (const [path, title, heading, bodyPhrase] of expectations) {
    const html = await (await request.get(path)).text();
    expect(html).toContain(`<title>${title}</title>`);
    expect(html).toContain(heading);
    expect(html.toLowerCase()).toContain(bodyPhrase);
    expect(html).toContain('"@type":"SoftwareApplication"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain("Frequently asked questions");
  }
});
