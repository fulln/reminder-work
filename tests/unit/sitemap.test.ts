import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const sitemap = readFileSync(resolve("public/sitemap.xml"), "utf8");

const blogCities = [
  "naha-okinawa",
  "kagoshima-yakushima",
  "fukuoka",
  "hiroshima",
  "osaka",
  "kyoto",
  "kanazawa-shirakawa-go",
  "kawaguchiko-fuji",
  "tokyo",
  "sendai-yamagata",
  "hakodate",
  "sapporo-otaru",
] as const;

describe("product sitemap", () => {
  it("includes the concrete itinerary and public reminder routes", () => {
    expect(sitemap).toMatch(
      /<loc>https:\/\/reminders\.work\/<\/loc>[\s\S]*?<priority>1\.0<\/priority>/u,
    );
    expect(sitemap).toMatch(
      /<loc>https:\/\/reminders\.work\/import<\/loc>[\s\S]*?<priority>0\.9<\/priority>/u,
    );
    for (const slug of [
      "online-reminder",
      "email-reminder",
      "recurring-reminder",
      "meeting-reminder",
      "deadline-reminder",
      "follow-up-reminder",
      "x-follow-reminder",
    ]) {
      expect(sitemap).toContain(`<loc>https://reminders.work/${slug}</loc>`);
      expect(sitemap).toContain(`<loc>https://reminders.work/zh/${slug}</loc>`);
    }
  });

  it("includes bilingual blog index and all Japan city guide URLs", () => {
    expect(sitemap).toContain("<loc>https://reminders.work/blog</loc>");
    expect(sitemap).toContain("<loc>https://reminders.work/zh/blog</loc>");
    for (const slug of blogCities) {
      expect(sitemap).toContain(
        `<loc>https://reminders.work/blog/${slug}</loc>`,
      );
      expect(sitemap).toContain(
        `<loc>https://reminders.work/zh/blog/${slug}</loc>`,
      );
    }
  });

  it("keeps language alternates and excludes private or generated URLs", () => {
    expect(sitemap).toContain('hreflang="zh-CN"');
    expect(sitemap).toContain('hreflang="x-default"');
    expect(sitemap).not.toContain("/auth/");
    expect(sitemap).not.toContain("/settings/");
    expect(sitemap).not.toContain(
      "<loc>https://reminders.work/reminders</loc>",
    );
    expect(sitemap).not.toContain("/feed/");
    expect(sitemap).not.toContain("?url=");
    expect(sitemap).not.toContain("calendar.ics");
  });
});
