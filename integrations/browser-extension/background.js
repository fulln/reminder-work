const X_TAB_URL_PATTERNS = ["https://x.com/*", "https://twitter.com/*"];

function normalizePathPrefix(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.pathname.replace(/\/+$/, "").toLowerCase();
  } catch {
    return "";
  }
}

function pickBestXTab(tabs, targetUrl, senderWindowId) {
  if (!Array.isArray(tabs) || tabs.length === 0) return null;
  const targetPath = normalizePathPrefix(targetUrl);

  const scored = tabs
    .filter((tab) => typeof tab.id === "number")
    .map((tab) => {
      let score = 0;
      const tabPath = normalizePathPrefix(tab.url ?? "");
      if (targetPath && targetPath !== "/home" && tabPath.startsWith(targetPath)) {
        score += 100;
      } else if (targetPath === "/home" && (tabPath === "/home" || tabPath === "")) {
        score += 50;
      }
      if (tab.windowId === senderWindowId) {
        score += 20;
      }
      if (tab.active) {
        score += 5;
      }
      return { tab, score, lastAccessed: tab.lastAccessed ?? 0 };
    })
    .sort((a, b) => b.score - a.score || b.lastAccessed - a.lastAccessed);

  return scored[0]?.tab ?? null;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || typeof message.type !== "string") return false;

  if (message.type === "RW_PING_TAB_BRIDGE") {
    chrome.tabs
      .query({ url: X_TAB_URL_PATTERNS })
      .then((tabs) => {
        sendResponse({ ok: true, xTabsCount: tabs.length });
      })
      .catch(() => {
        sendResponse({ ok: true, xTabsCount: 0 });
      });
    return true;
  }

  if (message.type === "RW_SWITCH_TO_X_TAB") {
    const targetUrl =
      typeof message.targetUrl === "string" ? message.targetUrl : "https://x.com/home";
    const senderWindowId = sender.tab?.windowId;

    chrome.tabs
      .query({ url: X_TAB_URL_PATTERNS })
      .then(async (tabs) => {
        const best = pickBestXTab(tabs, targetUrl, senderWindowId);
        if (!best || typeof best.id !== "number") {
          sendResponse({ ok: false, reason: "NO_OPEN_TAB" });
          return;
        }
        await chrome.tabs.update(best.id, { active: true });
        if (typeof best.windowId === "number") {
          await chrome.windows.update(best.windowId, { focused: true });
        }
        sendResponse({
          ok: true,
          action: "switched",
          url: best.url ?? targetUrl,
          title: best.title ?? "X",
        });
      })
      .catch((error) => {
        sendResponse({
          ok: false,
          reason: "SWITCH_FAILED",
          error: String(error),
        });
      });
    return true;
  }

  return false;
});
