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

test("uses a task-first mobile layout instead of shrinking the desktop composition", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");

  await page.goto("/?alerts=1");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await expect(
    page.getByRole("textbox", { name: "What should we remind you about?" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Choose date & time manually" })
    .click();

  const date = await page.getByLabel("Date").boundingBox();
  const time = await page.getByLabel("Time", { exact: true }).boundingBox();
  const zone = await page
    .getByLabel("Time zone", { exact: true })
    .boundingBox();
  expect(date).not.toBeNull();
  expect(time).not.toBeNull();
  expect(zone).not.toBeNull();
  expect(
    (time?.y ?? 0) - ((date?.y ?? 0) + (date?.height ?? 0)),
  ).toBeGreaterThan(8);
  expect(
    (zone?.y ?? 0) - ((time?.y ?? 0) + (time?.height ?? 0)),
  ).toBeGreaterThan(8);
  expect(Math.abs((date?.width ?? 0) - (time?.width ?? 0))).toBeLessThan(24);

  await expect(page.getByLabel("Time zone", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Schedule details/ }),
  ).toHaveCount(0);

  const review = page.getByRole("button", { name: "Review reminder" });
  await expect(review).toBeVisible();
  await expect(review.locator("..")).not.toHaveCSS("position", "fixed");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    await page.evaluate(() => document.documentElement.clientWidth),
  );
});

test("keeps the complete desktop composition visible", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium");

  await page.goto("/?alerts=1");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("textbox", { name: "What should we remind you about?" }),
  ).toBeVisible();
  await expect(page.getByLabel("Time zone", { exact: true })).toBeHidden();
  await page
    .getByRole("button", { name: "Choose date & time manually" })
    .click();
  await expect(page.getByLabel("Time zone", { exact: true })).toBeVisible();
  await expect(page.getByText("Schedule details", { exact: true })).toHaveCount(
    0,
  );
});

test("keeps advanced schedule options behind a disclosure on mobile presets", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");

  await page.goto("/recurring-reminder");
  await expect(page.getByLabel("Repeat schedule")).toBeHidden();
  await expandScheduleDetails(page);
  await expect(page.getByLabel("Repeat schedule")).toBeVisible();
});
