import { expect, test } from "@playwright/test";

test("parses the bundled ICS sample into the calendar workspace", async ({
  page,
}) => {
  await page.goto("/import");

  await expect(page.getByRole("tab", { name: /AI Generator/ })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(
    page.getByRole("textbox", { name: "Finalized trip details" }),
  ).toBeVisible();
  await expect(page.getByRole("tab", { name: "1 Enter trip" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByRole("button", { name: "Fill Sample" })).toBeHidden();
  await page
    .getByRole("textbox", { name: "Finalized trip details" })
    .fill("Flight MU5101 lands at Narita at 14:20");
  await expect(
    page.getByRole("link", { name: "Continue in ChatGPT" }),
  ).toHaveAttribute("href", /https:\/\/chatgpt\.com\/\?q=/u);
  await expect(
    page.getByRole("link", { name: "Continue in Claude" }),
  ).toHaveAttribute("href", /https:\/\/claude\.ai\/new\?q=/u);
  await expect(
    page.getByRole("link", { name: "Continue in Gemini" }),
  ).toHaveAttribute("href", /https:\/\/gemini\.google\.com\/app\?query=/u);
  await expect(
    page.getByRole("link", { name: "Continue in DeepSeek" }),
  ).toHaveAttribute("href", "https://chat.deepseek.com/");

  await page.getByRole("tab", { name: "2 Parse .ics" }).click();
  await expect(
    page.getByRole("textbox", { name: "Finalized trip details" }),
  ).toBeHidden();
  await page.getByRole("button", { name: "Fill Sample" }).click();

  await page.getByRole("tab", { name: "1 Enter trip" }).click();
  await expect(
    page.getByRole("textbox", { name: "Finalized trip details" }),
  ).toHaveValue("Flight MU5101 lands at Narita at 14:20");
  await page.getByRole("tab", { name: "2 Parse .ics" }).click();
  await page.getByRole("button", { name: "Parse & Sync Calendar" }).click();

  await expect(
    page.getByRole("heading", { name: "Tokyo Weekend Itinerary" }),
  ).toBeVisible();
  await expect(page.getByText("2 Events", { exact: true })).toBeVisible();
  await expect(page.getByText("1 Tasks", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("checkbox", { name: /Keep itinerary alerts/ }),
  ).toHaveCount(0);
});

test("offers in-page AI integration install options", async ({ page }) => {
  await page.goto("/import");
  await page.getByRole("tab", { name: "2 Parse .ics" }).click();

  await expect(
    page.getByRole("link", { name: "Install userscript" }),
  ).toHaveAttribute("href", "/reminders-work.user.js");
  await expect(
    page.getByRole("link", { name: /Chrome \/ Edge extension/ }),
  ).toHaveAttribute("href", "/reminders-work-ai-helper-chrome.zip");
});

test("returns signed-out users to the import page after authentication", async ({
  context,
  page,
}) => {
  await page.goto("/import");
  await page.getByRole("tab", { name: "2 Parse .ics" }).click();
  await page.getByRole("button", { name: "Fill Sample" }).click();
  await page.getByRole("button", { name: "Parse & Sync Calendar" }).click();

  await page.getByRole("button", { name: /Create Live Sync Link/ }).click();

  await expect(page).toHaveURL("/auth/login?return_to=%2Fimport");
  const returnCookie = (await context.cookies()).find(
    (cookie) => cookie.name === "reminder_auth_return",
  );
  expect(returnCookie?.value).toBe("%2Fimport");
  expect(returnCookie?.httpOnly).toBe(true);
  expect(returnCookie?.sameSite).toBe("Lax");
});

test("accepts a calendar sent directly from a trusted AI page", async ({
  page,
}) => {
  await page.goto("/import?source=ai-assistant");
  // Wait until the import studio (and its postMessage listener) is mounted.
  await expect(page.getByRole("tab", { name: /AI Generator/i })).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: /Finalized trip details/i }),
  ).toBeVisible();
  await page.evaluate(async () => {
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          resolve();
        });
      });
    });
    Object.defineProperty(window, "opener", {
      configurable: true,
      value: window,
    });
    window.dispatchEvent(
      new MessageEvent("message", {
        origin: "https://chatgpt.com",
        source: window,
        data: {
          type: "reminders-work:import-assistant-calendar",
          ics: "BEGIN:VCALENDAR\nVERSION:2.0\nX-WR-CALNAME:Shared AI Trip\nBEGIN:VEVENT\nUID:trip-1\nSUMMARY:Airport transfer\nDTSTART:20260820T090000Z\nEND:VEVENT\nEND:VCALENDAR",
        },
      }),
    );
  });

  await expect(
    page.getByRole("heading", { name: "Shared AI Trip" }),
  ).toBeVisible();
});

test("opens a shared calendar URL in subscription mode", async ({ page }) => {
  const feedUrl = "https://calendar.example/team.ics";
  await page.goto(`/import?url=${encodeURIComponent(feedUrl)}`);

  await expect(
    page.getByRole("tab", { name: "Subscribe URL" }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(
    page.getByRole("link", { name: /Apple Calendar/ }),
  ).toHaveAttribute("href", "webcal://calendar.example/team.ics");
  await expect(
    page.getByRole("link", { name: /Google Calendar/ }),
  ).toHaveAttribute(
    "href",
    `https://calendar.google.com/calendar/r?cid=${encodeURIComponent("webcal://calendar.example/team.ics")}`,
  );
});

test("keeps unparsed input and the source URL when switching language", async ({
  page,
}) => {
  const feedUrl = "https://calendar.example/team.ics";
  const tripDetails = "MU5101 lands at Narita at 14:20";
  const calendar = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
UID:language-switch-1
SUMMARY:Airport transfer
DTSTART:20260820T090000Z
END:VEVENT
END:VCALENDAR`;
  await page.goto(`/import?url=${encodeURIComponent(feedUrl)}`);
  await page.getByRole("tab", { name: "AI Generator" }).click();
  await page
    .getByRole("textbox", { name: "Finalized trip details" })
    .fill(tripDetails);
  await page.getByRole("tab", { name: "2 Parse .ics" }).click();
  await page.getByPlaceholder(/Paste AI-generated .ics code/).fill(calendar);

  await page.getByRole("link", { name: "中文" }).click();

  await expect(page).toHaveURL(`/zh/import?url=${encodeURIComponent(feedUrl)}`);
  await expect(
    page.getByPlaceholder(/在此直接粘贴 AI 生成的 .ics 代码/),
  ).toHaveValue(calendar);
  await expect(page.getByRole("tab", { name: "2 解析 .ics" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.getByRole("tab", { name: "1 输入行程" }).click();
  await expect(
    page.getByRole("textbox", { name: "输入已经确认好的行程" }),
  ).toHaveValue(tripDetails);
});

test("keeps the parsed workspace selections when switching language", async ({
  page,
}) => {
  await page.goto("/import");
  await page.getByRole("tab", { name: "2 Parse .ics" }).click();
  await page.getByRole("button", { name: "Fill Sample" }).click();
  await page.getByRole("button", { name: "Parse & Sync Calendar" }).click();
  await page.getByRole("tab", { name: /Tasks/ }).click();
  await page
    .getByPlaceholder("Filter by title or location...")
    .fill("passport");
  await page.getByRole("checkbox", { name: /Select All/ }).uncheck();

  await page.getByRole("link", { name: "中文" }).click();

  await expect(page).toHaveURL("/zh/import");
  await expect(
    page.getByRole("heading", { name: "Tokyo Weekend Itinerary" }),
  ).toBeVisible();
  await expect(page.getByRole("tab", { name: /待办提醒/ })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByPlaceholder("搜索日程标题或地点...")).toHaveValue(
    "passport",
  );
  await expect(
    page.getByRole("checkbox", {
      name: "Check passport, transit card, and hotel voucher",
    }),
  ).not.toBeChecked();
  await expect(
    page.getByRole("checkbox", { name: /保留行程中的通知/ }),
  ).toHaveCount(0);
});
