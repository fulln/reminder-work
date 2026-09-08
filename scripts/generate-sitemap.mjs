import { writeFile } from "node:fs/promises";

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
  ...["online-reminder", "meeting-reminder", "deadline-reminder"].map(
    (slug) => ({
      englishPath: `/${slug}`,
      chinesePath: `/zh/${slug}`,
      changefreq: "weekly",
      priority: "0.8",
    }),
  ),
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
