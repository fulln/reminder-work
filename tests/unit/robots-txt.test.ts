import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const robots = readFileSync(resolve("public/robots.txt"), "utf8");

describe("robots.txt", () => {
  it("blocks token and auth surfaces while allowing settings crawl for noindex", () => {
    expect(robots).toContain("Disallow: /verify/");
    expect(robots).toContain("Disallow: /manage/");
    expect(robots).toContain("Disallow: /unsubscribe/");
    expect(robots).toContain("Disallow: /auth/");
    expect(robots).toContain("Disallow: /reminders");
    // /settings/* stays crawlable so Google can see meta robots + X-Robots-Tag
    // noindex and drop the URL from the index (Disallow would hide the tags).
    expect(robots).not.toContain("Disallow: /settings");
    expect(robots).toContain("Sitemap: https://reminders.work/sitemap.xml");
  });
});
