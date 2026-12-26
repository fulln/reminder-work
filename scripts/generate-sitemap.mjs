import { readdirSync, readFileSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

function blogCitySlugs() {
  const directory = join(process.cwd(), "src/content/blog/cities");
  return readdirSync(directory)
    .filter((file) => file.endsWith(".ts"))
    .flatMap((file) => {
      const text = readFileSync(join(directory, file), "utf8");
      const match = /slug:\s*"([a-z0-9]+(?:-[a-z0-9]+)*)"/u.exec(text);
      return match?.[1] === undefined ? [] : [match[1]];
    })
    .sort();
}

const pages = [
  {
    englishPath: "/",
    chinesePath: "/zh",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    englishPath: "/import",
    chinesePath: "/zh/import",
    changefreq: "weekly",
    priority: "0.9",
  },
  ...[
    "online-reminder",
    "email-reminder",
    "recurring-reminder",
    "meeting-reminder",
    "deadline-reminder",
    "follow-up-reminder",
    "x-follow-reminder",
  ].map((slug) => ({
    englishPath: `/${slug}`,
    chinesePath: `/zh/${slug}`,
    changefreq: "weekly",
    priority: "0.8",
  })),
  {
    englishPath: "/blog",
    chinesePath: "/zh/blog",
    changefreq: "weekly",
    priority: "0.7",
  },
  ...blogCitySlugs().map((slug) => ({
    englishPath: `/blog/${slug}`,
    chinesePath: `/zh/blog/${slug}`,
    changefreq: "monthly",
    priority: "0.6",
  })),
  ...["about", "privacy", "contact"].map((slug) => ({
    englishPath: `/${slug}`,
    chinesePath: `/zh/${slug}`,
    changefreq: "monthly",
    priority: slug === "about" ? "0.6" : "0.4",
  })),
];
const origin = "https://reminders.work";

function alternateLinks(englishPath, chinesePath) {
  return `
    <xhtml:link rel="alternate" hreflang="en" href="${origin}${englishPath}" />
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${origin}${chinesePath}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${englishPath}" />`;
}

const urls = pages.flatMap(
  ({ englishPath, chinesePath, changefreq, priority }) =>
    [englishPath, chinesePath].map(
      (path) => `  <url>
    <loc>${origin}${path}</loc>${alternateLinks(englishPath, chinesePath)}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
    ),
);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

await writeFile(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(
  `sitemap: wrote ${urls.length} canonical URLs; product routes have highest priority`,
);
