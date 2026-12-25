import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import { readFile } from "node:fs/promises";

async function revealScheduleDetails(page: Page) {
  const toggle = page.getByRole("button", { name: /Schedule details/ });
  if (!(await toggle.isVisible())) return;

  await expect(async () => {
    if ((await toggle.getAttribute("aria-expanded")) !== "true") {
      await toggle.click();
    }

    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  }).toPass();
}

async function openOptionalReminder(page: Page) {
  await page.goto("/?alerts=1");
}

async function openScheduledOnlineReminder(
  page: Page,
  locale: "en" | "zh-CN" = "en",
) {
  await page.goto(
    locale === "zh-CN" ? "/zh/online-reminder" : "/online-reminder",
  );
  await page
    .getByRole("tab", {
      name: locale === "zh-CN" ? "定时邮件/推送" : "Scheduled alert",
    })
    .click();
}

test("reviews exact time then activates the reminder directly", async ({
  page,
}) => {
  await openOptionalReminder(page);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Turn settled plans into schedule-sharing and trip-sharing links",
  );
  await page
    .getByRole("textbox", { name: "What should we remind you about?" })
    .fill("Prepare launch notes on 2026-08-20 at 9am");
  await page.getByRole("button", { name: "Set date & time" }).click();
  await expect(page.getByText(/Understood · Smart rules/)).toBeVisible();
  await expect(page.getByRole("checkbox", { name: /Email/ })).toBeChecked();
  await expect(
    page.getByRole("checkbox", { name: /This browser/ }),
  ).not.toBeChecked();
  await page.getByLabel("Email address").fill("owner@example.com");
  await revealScheduleDetails(page);
  await page
    .getByLabel("Time zone", { exact: true })
    .selectOption("Asia/Shanghai");
  await expect(page.getByText("04 · Security", { exact: true })).toBeHidden();
  await page.getByRole("button", { name: "Review reminder" }).click();

  await expect(page.getByText("Asia/Shanghai", { exact: true })).toBeVisible();
  await expect(page.getByText(/01:00.*UTC/)).toBeVisible();
  await expect(page.getByText("04 · Security", { exact: true })).toBeVisible();
  await expect(page.getByText("Security check complete.")).toBeVisible();
  const calendarDownload = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download one-time calendar event" })
    .click();
  const calendar = await calendarDownload;
  expect(calendar.suggestedFilename()).toBe("reminder.ics");
  const calendarPath = await calendar.path();
  expect(await readFile(calendarPath, "utf8")).toContain(
    "DTSTART;TZID=Asia/Shanghai:20260820T090000",
  );
  await page.getByRole("button", { name: "Create reminder" }).click();
  await expect(
    page.getByRole("heading", { name: "Your reminder is active" }),
  ).toBeVisible();
  await expect(page.getByTestId("live-countdown")).toBeVisible();
  await expect(page.getByRole("timer")).toBeVisible();
  await expect(
    page.getByText("Prepare launch notes", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/unsubscribe controls/i)).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Download one-time calendar event" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Manage reminder" }),
  ).toHaveAttribute("href", /\/manage\//u);
  await expect(
    page.getByRole("button", { name: "Create another reminder" }),
  ).toBeVisible();
});

test("shows a live countdown on Online Reminder after creation", async ({
  page,
}) => {
  const due = new Date(Date.now() + 90 * 60_000);
  const localDate = due.toISOString().slice(0, 10);
  const localTime = due.toISOString().slice(11, 16);

  await openScheduledOnlineReminder(page);
  await page
    .getByLabel("Reminder", { exact: true })
    .fill("Live countdown check");
  await page.getByLabel("Date", { exact: true }).fill(localDate);
  await page.getByLabel("Time", { exact: true }).fill(localTime);
  await page.getByLabel("Time zone", { exact: true }).selectOption("UTC");
  await page.getByRole("checkbox", { name: /Email/ }).check();
  await page.getByLabel("Email address").fill("owner@example.com");
  await page.getByRole("button", { name: "Review reminder" }).click();
  await page.getByRole("button", { name: "Create reminder" }).click();

  await expect(
    page.getByRole("heading", { name: "Your reminder is active" }),
  ).toBeVisible();
  const countdown = page.getByTestId("live-countdown");
  await expect(countdown).toHaveAttribute("data-state", "counting");
  await expect(page.getByRole("timer")).toHaveText(/^\d{2}:\d{2}:\d{2}$/);
  await expect(
    page.getByText("Live countdown check", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Time remaining")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Manage reminder" }),
  ).toBeVisible();
});

test("marks Online Reminder as due when the scheduled time is already past", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const browserState = window as Window & {
      __dueNotifications?: { title: string; body?: string }[];
    };
    browserState.__dueNotifications = [];
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: class MockNotification {
        static permission: NotificationPermission = "granted";
        static requestPermission() {
          return Promise.resolve("granted" as const);
        }
        constructor(title: string, options?: NotificationOptions) {
          browserState.__dueNotifications?.push({
            title,
            body: options?.body,
          });
        }
        close() {
          return undefined;
        }
      },
    });
  });

  await openScheduledOnlineReminder(page);
  await page.getByLabel("Reminder", { exact: true }).fill("Already due check");
  await page.getByLabel("Date", { exact: true }).fill("2020-01-01");
  await page.getByLabel("Time", { exact: true }).fill("09:00");
  await page.getByLabel("Time zone", { exact: true }).selectOption("UTC");
  await page.getByRole("checkbox", { name: /Email/ }).check();
  await page.getByLabel("Email address").fill("owner@example.com");
  await page.getByRole("button", { name: "Review reminder" }).click();
  await page.getByRole("button", { name: "Create reminder" }).click();

  await expect(page.getByTestId("live-countdown")).toHaveAttribute(
    "data-state",
    "due",
  );
  await expect(page.getByRole("alert")).toContainText(/reminder is due/i);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (window as Window & { __dueNotifications?: unknown[] })
            .__dueNotifications?.length ?? 0,
      ),
    )
    .toBe(1);
});

test("Chinese Online Reminder shows the post-create countdown in Chinese", async ({
  page,
}) => {
  const due = new Date(Date.now() + 2 * 60 * 60_000);
  const localDate = due.toISOString().slice(0, 10);
  const localTime = due.toISOString().slice(11, 16);

  await openScheduledOnlineReminder(page, "zh-CN");
  await page.getByLabel("提醒事项", { exact: true }).fill("倒计时检查");
  await page.getByLabel("日期", { exact: true }).fill(localDate);
  await page.getByLabel("时间", { exact: true }).fill(localTime);
  await page.getByLabel("时区", { exact: true }).selectOption("UTC");
  await page.getByRole("checkbox", { name: /电子邮件/ }).check();
  await page.getByLabel("电子邮箱地址").fill("owner@example.com");
  await page.getByRole("button", { name: "核对提醒" }).click();
  await page.getByRole("button", { name: "创建提醒" }).click();

  await expect(
    page.getByRole("heading", { name: "您的提醒已启用" }),
  ).toBeVisible();
  await expect(page.getByTestId("live-countdown")).toBeVisible();
  await expect(page.getByText("距离提醒还剩")).toBeVisible();
  await expect(page.getByText("倒计时检查", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "管理提醒" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "再创建一个提醒" }),
  ).toBeVisible();
});

test("moves focus to actionable validation feedback", async ({ page }) => {
  await openOptionalReminder(page);
  await page
    .getByRole("button", { name: "Choose date & time manually" })
    .click();
  await page.getByRole("button", { name: "Review reminder" }).click();
  const alert = page.getByRole("alert");
  await expect(alert).toBeVisible();
  await expect(alert).toBeFocused();
  await expect(
    page.getByText("Enter what you want to remember."),
  ).toBeVisible();
});

test("keeps quick and manual entry as mutually exclusive modes", async ({
  page,
}) => {
  await openOptionalReminder(page);

  const quickInput = page.getByRole("textbox", {
    name: "What should we remind you about?",
  });
  const manualInput = page.getByRole("textbox", {
    name: "Reminder",
    exact: true,
  });

  await expect(quickInput).toBeVisible();
  await expect(manualInput).toBeHidden();

  await page
    .getByRole("button", { name: "Choose date & time manually" })
    .click();
  await expect(quickInput).toBeHidden();
  await expect(manualInput).toBeVisible();

  await page.getByRole("button", { name: "Use quick create" }).click();
  await expect(quickInput).toBeVisible();
  await expect(manualInput).toBeHidden();
});

test("uses Chrome on-device AI before deterministic reminder parsing", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const browserState = window as Window & { __localModelPrompts?: number };
    browserState.__localModelPrompts = 0;
    Object.defineProperty(globalThis, "LanguageModel", {
      configurable: true,
      value: {
        availability: () => Promise.resolve("available"),
        create: () =>
          Promise.resolve({
            prompt: () => {
              browserState.__localModelPrompts =
                (browserState.__localModelPrompts ?? 0) + 1;
              return Promise.resolve(
                JSON.stringify({
                  normalizedText: "Call Jordan on 2030-08-20 at 09:00",
                }),
              );
            },
          }),
      },
    });
  });

  await openOptionalReminder(page);
  await page
    .getByRole("textbox", { name: "What should we remind you about?" })
    .fill("Please untangle this reminder for Jordan");
  await page.getByRole("button", { name: "Set date & time" }).click();

  await expect(page.getByText(/Understood · On-device AI/)).toBeVisible();
  await expect(page.getByText("Call Jordan", { exact: true })).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        (window as Window & { __localModelPrompts?: number })
          .__localModelPrompts,
    ),
  ).toBe(1);
});

test("hands an iCalendar file to the operating system when supported", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const browserState = window as Window & { __sharedCalendar?: string };
    Object.defineProperty(navigator, "canShare", {
      configurable: true,
      value: () => true,
    });
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async (data: ShareData) => {
        const file = data.files?.[0];
        browserState.__sharedCalendar = await file?.text();
      },
    });
  });

  await openOptionalReminder(page);
  await page
    .getByRole("textbox", { name: "What should we remind you about?" })
    .fill("Prepare launch notes on 2030-08-20 at 9am");
  await page.getByRole("button", { name: "Set date & time" }).click();
  await page.getByLabel("Email address").fill("owner@example.com");
  await revealScheduleDetails(page);
  await page
    .getByLabel("Time zone", { exact: true })
    .selectOption("Asia/Shanghai");
  await expect(
    page.getByText(/2030-08-20 · 09:00 · Asia\/Shanghai/),
  ).toBeVisible();
  await page.getByRole("button", { name: "Review reminder" }).click();

  await page.getByRole("button", { name: "Add this reminder once" }).click();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (window as Window & { __sharedCalendar?: string }).__sharedCalendar,
      ),
    )
    .toContain("DTSTART;TZID=Asia/Shanghai:20300820T090000");
});

test("enables this browser explicitly and creates a push-only reminder", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const browserState = window as Window & {
      __notificationPermissionRequests?: number;
      __testNotifications?: number;
    };
    browserState.__notificationPermissionRequests = 0;
    browserState.__testNotifications = 0;
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: {
        permission: "default",
        requestPermission: () => {
          browserState.__notificationPermissionRequests =
            (browserState.__notificationPermissionRequests ?? 0) + 1;
          return Promise.resolve("granted");
        },
      },
    });
    Object.defineProperty(window, "PushManager", {
      configurable: true,
      value: true,
    });
    const subscription = {
      toJSON: () => ({
        endpoint: "https://push.example.com/send/browser-test",
        keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
      }),
    };
    const registration = {
      pushManager: {
        getSubscription: () => Promise.resolve(null),
        subscribe: () => Promise.resolve(subscription),
      },
      showNotification: () => {
        browserState.__testNotifications =
          (browserState.__testNotifications ?? 0) + 1;
        return Promise.resolve();
      },
    };
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration: () => Promise.resolve(undefined),
        register: () => Promise.resolve(registration),
        ready: Promise.resolve(registration),
      },
    });
  });

  await openOptionalReminder(page);
  expect(
    await page.evaluate(
      () =>
        (window as Window & { __notificationPermissionRequests?: number })
          .__notificationPermissionRequests,
    ),
  ).toBe(0);
  await page
    .getByRole("textbox", { name: "What should we remind you about?" })
    .fill("Review the launch notes on 2026-08-20 at 9am");
  await page.getByRole("button", { name: "Set date & time" }).click();
  await page.getByRole("checkbox", { name: /This browser/ }).check();
  await expect(page.getByLabel("Email address")).toBeVisible();
  await expect(
    page.getByText("Backup when browser delivery is unavailable"),
  ).toBeVisible();
  await page.getByRole("checkbox", { name: /Email/ }).uncheck();
  await expect(page.getByLabel("Email address")).toBeHidden();
  await page
    .getByRole("button", { name: "Enable browser notifications" })
    .click();
  await expect(page.getByText("Browser notifications enabled")).toBeVisible();
  await expect(
    page.getByText("This browser can receive your reminders."),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Test again" })).toHaveCount(0);
  expect(
    await page.evaluate(
      () =>
        (window as Window & { __notificationPermissionRequests?: number })
          .__notificationPermissionRequests,
    ),
  ).toBe(1);
  expect(
    await page.evaluate(
      () =>
        (window as Window & { __testNotifications?: number })
          .__testNotifications,
    ),
  ).toBe(1);

  await page.getByRole("button", { name: "Review reminder" }).click();
  await expect(
    page.getByText("Browser notification", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Create reminder" }).click();
  await expect(
    page.getByRole("heading", { name: "This browser will remind you" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Manage reminder" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", {
      name: "Download one-time calendar event",
    }),
  ).toBeVisible();
});

test("reviews Online Reminder with realistic padded Base64 browser push keys", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const p256dhBytes = new Uint8Array(65).fill(0x21);
    p256dhBytes[0] = 0x04;
    p256dhBytes[8] = 0xfb;
    p256dhBytes[16] = 0xff;
    const authBytes = new Uint8Array(16).fill(0x2b);
    authBytes[1] = 0xfe;
    const toBase64 = (bytes: Uint8Array) => {
      let binary = "";
      for (const byte of bytes) binary += String.fromCharCode(byte);
      return btoa(binary);
    };
    const p256dh = toBase64(p256dhBytes);
    const auth = toBase64(authBytes);
    if (!/[+/=]/.test(p256dh) || !/[+/=]/.test(auth)) {
      throw new Error("expected standard Base64 with reserved characters");
    }
    const subscription = {
      toJSON: () => ({
        endpoint: "https://fcm.googleapis.com/fcm/send/online-reminder-real",
        expirationTime: null,
        keys: { p256dh, auth },
      }),
    };
    const registration = {
      pushManager: {
        getSubscription: () => Promise.resolve(null),
        subscribe: () => Promise.resolve(subscription),
      },
      showNotification: () => Promise.resolve(),
    };
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: {
        permission: "default",
        requestPermission: () => Promise.resolve("granted"),
      },
    });
    Object.defineProperty(window, "PushManager", {
      configurable: true,
      value: true,
    });
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration: () => Promise.resolve(undefined),
        register: () => Promise.resolve(registration),
        ready: Promise.resolve(registration),
      },
    });
  });

  await openScheduledOnlineReminder(page);
  await page
    .getByLabel("Reminder", { exact: true })
    .fill("Review the quarterly plan");
  await page.getByLabel("Date", { exact: true }).fill("2026-12-25");
  await page.getByLabel("Time", { exact: true }).fill("09:00");
  await page
    .getByLabel("Time zone", { exact: true })
    .selectOption("Asia/Shanghai");
  await page.getByRole("checkbox", { name: /This browser/ }).check();
  await page.getByRole("checkbox", { name: /Email/ }).uncheck();
  await page
    .getByRole("button", { name: "Enable browser notifications" })
    .click();
  await expect(page.getByText("Browser notifications enabled")).toBeVisible();

  await page.getByRole("button", { name: "Review reminder" }).click();
  await expect(
    page.getByText("Browser notification", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Create reminder" }),
  ).toBeVisible();
  await expect(
    page.getByText("Review the quarterly plan", { exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("composer-error-summary")).toHaveCount(0);
});

test("reuses an existing granted browser subscription without enabling again", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const subscription = {
      toJSON: () => ({
        endpoint: "https://push.example.com/send/existing-browser",
        keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
      }),
    };
    const registration = {
      pushManager: {
        getSubscription: () => Promise.resolve(subscription),
        subscribe: () => Promise.resolve(subscription),
      },
      showNotification: () => Promise.resolve(),
    };
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: {
        permission: "granted",
        requestPermission: () => Promise.resolve("granted"),
      },
    });
    Object.defineProperty(window, "PushManager", {
      configurable: true,
      value: true,
    });
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration: () => Promise.resolve(registration),
        register: () => Promise.resolve(registration),
        ready: Promise.resolve(registration),
      },
    });
  });

  await openOptionalReminder(page);
  await page
    .getByRole("textbox", { name: "What should we remind you about?" })
    .fill("Reuse the existing browser push on 2030-08-20 at 9am");
  await page.getByRole("button", { name: "Set date & time" }).click();
  await page.getByRole("checkbox", { name: /This browser/ }).check();
  await page.getByRole("checkbox", { name: /Email/ }).uncheck();
  await expect(page.getByText("Browser notifications enabled")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Enable browser notifications" }),
  ).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Test again" })).toHaveCount(0);

  await page.getByRole("button", { name: "Review reminder" }).click();
  await page.getByRole("button", { name: "Create reminder" }).click();
  await expect(
    page.getByRole("heading", { name: "This browser will remind you" }),
  ).toBeVisible();
});

test("clears a stale browser push field error once notifications are enabled", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const browserState = window as Window & {
      __notificationPermission?: NotificationPermission;
    };
    browserState.__notificationPermission = "default";
    const subscription = {
      toJSON: () => ({
        endpoint: "https://push.example.com/send/after-error",
        keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
      }),
    };
    const registration = {
      pushManager: {
        getSubscription: () => Promise.resolve(null),
        subscribe: () => Promise.resolve(subscription),
      },
      showNotification: () => Promise.resolve(),
    };
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: {
        get permission() {
          return browserState.__notificationPermission;
        },
        requestPermission: () => {
          browserState.__notificationPermission = "granted";
          return Promise.resolve("granted");
        },
      },
    });
    Object.defineProperty(window, "PushManager", {
      configurable: true,
      value: true,
    });
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration: () => Promise.resolve(undefined),
        register: () => Promise.resolve(registration),
        ready: Promise.resolve(registration),
      },
    });
  });

  await openOptionalReminder(page);
  await page
    .getByRole("textbox", { name: "What should we remind you about?" })
    .fill("Fix the stale push error on 2030-08-20 at 9am");
  await page.getByRole("button", { name: "Set date & time" }).click();
  await page.getByRole("checkbox", { name: /This browser/ }).check();
  await page.getByRole("checkbox", { name: /Email/ }).uncheck();
  await page.getByRole("button", { name: "Review reminder" }).click();
  await expect(page.getByTestId("composer-error-summary")).toBeVisible();
  await expect(
    page.getByText("Enable browser notifications on this device."),
  ).toBeVisible();

  await page
    .getByRole("button", { name: "Enable browser notifications" })
    .click();
  await expect(page.getByText("Browser notifications enabled")).toBeVisible();
  await expect(
    page.getByText("Enable browser notifications on this device."),
  ).toHaveCount(0);
  await expect(page.getByTestId("composer-error-summary")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Test again" })).toHaveCount(0);
});

test("Edit details returns to the draft without a stuck validation banner", async ({
  page,
}) => {
  await openOptionalReminder(page);
  await page
    .getByRole("textbox", { name: "What should we remind you about?" })
    .fill("Edit without a false validation banner on 2030-08-20 at 9am");
  await page.getByRole("button", { name: "Set date & time" }).click();
  await page.getByLabel("Email address").fill("owner@example.com");
  await page.getByRole("button", { name: "Review reminder" }).click();
  await expect(
    page.getByRole("heading", { name: "Confirm this reminder" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Edit details" }).click();
  await expect(
    page.getByRole("button", { name: "Review reminder" }),
  ).toBeVisible();
  await expect(page.getByTestId("composer-error-summary")).toHaveCount(0);
  await expect(page.getByText("Review the reminder details.")).toHaveCount(0);
  await expect(
    page.getByText("Each highlighted field explains what to change."),
  ).toHaveCount(0);
});

test("Online Reminder defaults to an upcoming local date and time", async ({
  page,
}) => {
  await openScheduledOnlineReminder(page);
  const dateInput = page.getByLabel("Date", { exact: true });
  const timeInput = page.getByLabel("Time", { exact: true });
  await expect(dateInput).not.toHaveValue("");
  await expect(timeInput).toHaveValue("09:00");

  await expect
    .poll(async () =>
      page.evaluate(() => {
        const date = (
          document.getElementById("localDate") as HTMLInputElement | null
        )?.value;
        const time = (
          document.getElementById("localTime") as HTMLInputElement | null
        )?.value;
        const timeZone = (
          document.getElementById("timeZone") as HTMLSelectElement | null
        )?.value;
        if (
          date === undefined ||
          time === undefined ||
          timeZone === undefined ||
          date === "" ||
          time === ""
        ) {
          return false;
        }
        const formatter = new Intl.DateTimeFormat("en-CA", {
          timeZone,
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
        });
        const values = new Map(
          formatter
            .formatToParts(new Date())
            .map((part) => [part.type, part.value]),
        );
        const year = values.get("year") ?? "";
        const month = values.get("month") ?? "";
        const day = values.get("day") ?? "";
        const hour = values.get("hour") ?? "";
        const minute = values.get("minute") ?? "";
        if (
          year === "" ||
          month === "" ||
          day === "" ||
          hour === "" ||
          minute === ""
        ) {
          return false;
        }
        const nowStamp = `${year}-${month}-${day}T${hour}:${minute}`;
        return `${date}T${time}` > nowStamp;
      }),
    )
    .toBe(true);
});

test("validation summary requires a visible inline field error", async ({
  page,
}) => {
  await openScheduledOnlineReminder(page);
  await page.getByLabel("Reminder", { exact: true }).fill("");
  await page.getByRole("checkbox", { name: /Email/ }).check();
  await page.getByLabel("Email address").fill("not-an-email");
  await page.getByRole("button", { name: "Review reminder" }).click();

  const summary = page.getByTestId("composer-error-summary");
  await expect(summary).toBeVisible();
  await expect(summary).toContainText(
    "Each highlighted field explains what to change.",
  );
  await expect(
    page.getByText("Enter what you want to remember."),
  ).toBeVisible();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
  await expect(page.getByLabel("Reminder", { exact: true })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(page.getByLabel("Email address")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
});

test("recovers browser delivery after notification permission is allowed in site settings", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const browserState = window as Window & {
      __notificationPermission?: NotificationPermission;
      __notificationPermissionRequests?: number;
      __testNotifications?: number;
    };
    browserState.__notificationPermission = "denied";
    browserState.__notificationPermissionRequests = 0;
    browserState.__testNotifications = 0;
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: {
        get permission() {
          return browserState.__notificationPermission;
        },
        requestPermission: () => {
          browserState.__notificationPermissionRequests =
            (browserState.__notificationPermissionRequests ?? 0) + 1;
          browserState.__notificationPermission = "granted";
          return Promise.resolve("granted");
        },
      },
    });
    Object.defineProperty(window, "PushManager", {
      configurable: true,
      value: true,
    });
    const subscription = {
      toJSON: () => ({
        endpoint: "https://push.example.com/send/recovered-browser",
        keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
      }),
    };
    const registration = {
      pushManager: {
        getSubscription: () => Promise.resolve(null),
        subscribe: () => Promise.resolve(subscription),
      },
      showNotification: () => {
        browserState.__testNotifications =
          (browserState.__testNotifications ?? 0) + 1;
        return Promise.resolve();
      },
    };
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration: () => Promise.resolve(undefined),
        register: () => Promise.resolve(registration),
        ready: Promise.resolve(registration),
      },
    });
  });

  await openOptionalReminder(page);
  await page
    .getByRole("textbox", { name: "What should we remind you about?" })
    .fill("Review the blocked notification recovery on 2030-08-20 at 9am");
  await page.getByRole("button", { name: "Set date & time" }).click();
  await page.getByRole("checkbox", { name: /This browser/ }).check();
  await expect(page.getByText("Notifications are blocked")).toBeVisible();

  await page.getByRole("button", { name: "I've allowed it — retry" }).click();
  await expect(page.getByText("Notifications are still blocked")).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        (window as Window & { __notificationPermissionRequests?: number })
          .__notificationPermissionRequests,
    ),
  ).toBe(0);

  await page.evaluate(() => {
    (
      window as Window & {
        __notificationPermission?: NotificationPermission;
      }
    ).__notificationPermission = "granted";
  });
  await page.getByRole("button", { name: "I've allowed it — retry" }).click();

  await expect(page.getByText("Browser notifications enabled")).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        (window as Window & { __notificationPermissionRequests?: number })
          .__notificationPermissionRequests,
    ),
  ).toBe(0);
  expect(
    await page.evaluate(
      () =>
        (window as Window & { __testNotifications?: number })
          .__testNotifications,
    ),
  ).toBe(1);
});

test("keeps public purpose and labels in server HTML", async ({ request }) => {
  const response = await request.get("/");
  const html = await response.text();
  expect(html).toContain(
    "AI skill · Browser helpers · Web tool · Calendar service",
  );
  expect(html).toContain(
    "Turn settled plans into schedule-sharing and trip-sharing links",
  );
  expect(html).toContain("Get calendar link");
  expect(html).toContain("Download Calendar Skill v0.1.0");
  expect(html).not.toContain("Get trip link");
  expect(html).toContain("reminders-work-ai-helper-chrome.zip");
  expect(html).toContain("reminders-work.user.js");
  expect(html).toContain("https://reminders.work/og.png");
  expect(html).not.toContain("Optional alerts");
  expect(html).not.toContain("Off by default");
});
