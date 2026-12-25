(() => {
  const PAGE_SOURCE = "rw-page-tab-bridge";
  const EXT_SOURCE = "rw-ext-tab-bridge";

  document.documentElement.dataset.rwTabBridge = "ready";

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    const data = event.data;
    if (!data || data.source !== PAGE_SOURCE || typeof data.type !== "string") {
      return;
    }

    const requestId = data.requestId;

    if (data.type === "RW_PING_TAB_BRIDGE") {
      chrome.runtime.sendMessage({ type: "RW_PING_TAB_BRIDGE" }, (response) => {
        window.postMessage(
          {
            source: EXT_SOURCE,
            type: "RW_PONG_TAB_BRIDGE",
            requestId,
            ok: Boolean(response?.ok),
            xTabsCount:
              typeof response?.xTabsCount === "number"
                ? response.xTabsCount
                : 0,
          },
          window.location.origin,
        );
      });
      return;
    }

    if (data.type === "RW_SWITCH_TO_X_TAB") {
      chrome.runtime.sendMessage(
        {
          type: "RW_SWITCH_TO_X_TAB",
          targetUrl: data.targetUrl,
        },
        (response) => {
          window.postMessage(
            {
              source: EXT_SOURCE,
              type: "RW_SWITCH_TO_X_TAB_RESULT",
              requestId,
              ok: Boolean(response?.ok),
              reason: response?.reason ?? null,
              url: response?.url ?? null,
              title: response?.title ?? null,
            },
            window.location.origin,
          );
        },
      );
    }
  });
})();
