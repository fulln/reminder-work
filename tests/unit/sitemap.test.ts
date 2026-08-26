import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const sitemap = readFileSync(resolve("public/sitemap.xml"), "utf8");

describe("product sitemap", () => {
  it("gives the concrete itinerary tool routes the highest search priority", () => {
    expect(sitemap).toMatch(
      /<loc>https:\/\/reminders\.work\/<\/loc>[\s\S]*?<priority>1\.0<\/priority>/u,
    );
    expect(sitemap).toMatch(
      /<loc>https:\/\/reminders\.work\/import<\/loc>[\s\S]*?<priority>0\.9<\/priority>/u,
    );
    expect(sitemap).not.toContain("/online-reminder");
    expect(sitemap).not.toContain("/email-reminder");
    expect(sitemap).not.toContain("/recurring-reminder");
  });

  it("keeps language alternates and excludes private or generated URLs", () => {
    expect(sitemap).toContain('hreflang="zh-CN"');
    expect(sitemap).toContain('hreflang="x-default"');
    expect(sitemap).not.toContain("/auth/");
    expect(sitemap).not.toContain("/feed/");
    expect(sitemap).not.toContain("?url=");
  });
});
