import { execFile } from "node:child_process";
import { readFile, rm, utimes, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";

const repositoryRoot = resolve(import.meta.dirname, "..");
const runFile = promisify(execFile);
const extensionDirectory = resolve(
  repositoryRoot,
  "integrations/browser-extension",
);
const extensionArchive = resolve(
  repositoryRoot,
  "public/reminders-work-ai-helper-chrome.zip",
);
const extensionIconPaths = [16, 32, 48, 128].map((size) =>
  resolve(extensionDirectory, `icon-${size}.png`),
);
const extensionManifestPath = resolve(extensionDirectory, "manifest.json");
const extensionContentPath = resolve(extensionDirectory, "content.js");
const extensionBackgroundPath = resolve(extensionDirectory, "background.js");
const extensionTabBridgePath = resolve(extensionDirectory, "tab-bridge.js");
const archiveInputPaths = [
  extensionManifestPath,
  extensionContentPath,
  extensionBackgroundPath,
  extensionTabBridgePath,
  ...extensionIconPaths,
];
const reproducibleTimestamp = new Date("2000-01-01T00:00:00.000Z");
const source = await readFile(
  resolve(repositoryRoot, "integrations/ai-assistant-bridge.js"),
  "utf8",
);
const userscriptHeader = `// ==UserScript==
// @name         Reminders.work AI 行程规整助手
// @namespace    https://reminders.work/
// @version      0.3.11
// @description  在 ChatGPT、Claude、Gemini、DeepSeek 输入框中一键规整行程并获取日历共享链接
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @match        https://claude.ai/*
// @match        https://gemini.google.com/*
// @match        https://chat.deepseek.com/*
// @grant        GM_setClipboard
// @run-at       document-idle
// @downloadURL  https://reminders.work/reminders-work.user.js
// @updateURL    https://reminders.work/reminders-work.user.js
// ==/UserScript==

`;

await Promise.all([
  writeFile(
    resolve(repositoryRoot, "public/reminders-work.user.js"),
    userscriptHeader + source,
  ),
  writeFile(extensionContentPath, source),
]);

await Promise.all(
  archiveInputPaths.map((path) =>
    utimes(path, reproducibleTimestamp, reproducibleTimestamp),
  ),
);
await rm(extensionArchive, { force: true });
await runFile(
  "zip",
  ["-j", "-q", "-X", extensionArchive, ...archiveInputPaths],
  { cwd: repositoryRoot },
);
