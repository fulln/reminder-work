import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const sitemap = readFileSync(resolve("public/sitemap.xml"), "utf8");

describe("product sitemap", () => {
  it("includes the concrete itinerary and proven reminder routes", () => {
    expect(sitemap).toMatch(
      /<loc>https:\/\/reminders\.work\/<\/loc>[\s\S]*?<priority>1\.0<\/priority>/u,
    );
    expect(sitemap).toMatch(
      /<loc>https:\/\/reminders\.work\/import<\/loc>[\s\S]*?<priority>0\.9<\/priority>/u,
    );
    for (const slug of [
      "online-reminder",
      "meeting-reminder",
      "deadline-reminder",
    ]) {
      expect(sitemap).toContain(`<loc>https://reminders.work/${slug}</loc>`);
      expect(sitemap).toContain(`<loc>https://reminders.work/zh/${slug}</loc>`);
    }
    expect(sitemap).not.toContain("/email-reminder");
    expect(sitemap).not.toContain("/recurring-reminder");
    expect(sitemap).not.toContain("/follow-up-reminder");
  });

  it("keeps language alternates and excludes private or generated URLs", () => {
    expect(sitemap).toContain('hreflang="zh-CN"');
    expect(sitemap).toContain('hreflang="x-default"');
    expect(sitemap).not.toContain("/auth/");
    expect(sitemap).not.toContain("/feed/");
    expect(sitemap).not.toContain("?url=");
  });
});
