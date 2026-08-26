import { defineConfig, devices } from "@playwright/test";

const localChrome =
  process.env.PLAYWRIGHT_USE_SYSTEM_CHROME === "1"
    ? { channel: "chrome" as const }
    : {};
const webServerCommand = process.env.CI
  ? "npm run start -- --host 127.0.0.1 --port 5173"
  : "npm run dev -- --host 127.0.0.1";

export default defineConfig({
  testDir: "./tests",
  testMatch: ["e2e/**/*.spec.ts", "visual/**/*.spec.ts"],
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://127.0.0.1:5173",
    trace: "on-first-retry",
  },
  webServer: {
    command: webServerCommand,
    url: "http://127.0.0.1:5173",
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], ...localChrome },
    },
    {
      name: "mobile",
      use: {
        ...devices["iPhone 13"],
        browserName: "chromium",
        ...localChrome,
      },
    },
  ],
});
