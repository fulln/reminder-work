// ==UserScript==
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

(() => {
  "use strict";

  const bridgeId = "reminders-work-ai-bridge";
  const siteOrigin = "https://reminders.work";
  const messageType = "reminders-work:import-assistant-calendar";
  const acceptedType = "reminders-work:assistant-calendar-accepted";
  const shareReadyType = "reminders-work:assistant-calendar-share-ready";
  const shareFailedType = "reminders-work:assistant-calendar-share-failed";
  const isZh = navigator.language.toLowerCase().startsWith("zh");
  const exportPrompt = isZh
    ? "请把我们已经确认好的旅途安排原样规整成标准 RFC 5545 iCalendar (.ics) 纯代码。不要重新规划或改变日期、地点和决定。事件使用 VEVENT，准备事项使用 VTODO；保留时区、地址、预订号和备注。直接输出从 BEGIN:VCALENDAR 到 END:VCALENDAR 的完整代码，不要添加解释。"
    : "Convert the travel arrangements we already finalized into valid RFC 5545 iCalendar (.ics) code. Do not replan or change dates, places, or decisions. Use VEVENT for itinerary events and VTODO for preparation tasks; preserve time zones, addresses, booking references, and notes. Output only the complete code from BEGIN:VCALENDAR through END:VCALENDAR.";

  const composerSelectors = [
    "#prompt-textarea",
    "input-area-v2 rich-textarea .ql-editor[contenteditable='true']",
    "rich-textarea .ql-editor[contenteditable='true']",
    "rich-textarea [contenteditable='true']",
    "div.ql-editor.textarea.new-input-ui[contenteditable='true']",
    ".ql-editor[contenteditable='true']",
    ".ProseMirror[contenteditable='true']",
    "[contenteditable='true'][role='textbox']",
    "textarea",
  ];
  const sendButtonSelector = [
    "[data-testid='send-button']",
    "button[aria-label*='Send']",
    "button[aria-label*='send']",
    "button[aria-label*='发送']",
    "button[data-test-id='send-button']",
    "button.send-button",
    ".send-button-container button",
    "[role='button'].ds-button--primary.ds-button--filled.ds-button--circle",
    "button[type='submit']",
  ].join(",");
  const geminiActionSelector = [
    ".input-area-buttons",
    ".input-area-v2-toolbar",
    ".leading-actions-wrapper",
    ".trailing-actions",
    ".action-buttons",
    ".send-button-container",
  ].join(",");
  const geminiUploadButtonSelector = [
    "button[aria-label*='upload' i]",
    "button[aria-label*='add files' i]",
    "button[aria-label*='上传']",
    "button[aria-label*='添加文件']",
  ].join(",");

  const host = document.createElement("span");
  host.id = bridgeId;
  host.style.cssText =
    "display:inline-flex;align-items:center;flex:0 0 auto;margin:0 4px;vertical-align:middle;z-index:2";
  const shadow = host.attachShadow({ mode: "open" });
  shadow.innerHTML = `<style>
    :host{font:14px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    button{align-items:center;background:transparent;border:0;border-radius:999px;color:inherit;cursor:pointer;display:inline-flex;font:600 14px/1 inherit;gap:7px;height:36px;padding:0 11px;transition:background-color 140ms ease,border-color 140ms ease,color 140ms ease,transform 140ms cubic-bezier(.23,1,.32,1);white-space:nowrap}
    button:hover{background:rgba(127,127,127,.12)}
    button:active{transform:scale(.97)}
    button:focus-visible{outline:2px solid #2f5bff;outline-offset:2px}
    button[data-ready="true"]{color:#2f5bff}
    svg{height:18px;width:18px}
    :host([data-site="chatgpt"]) button{background:rgba(127,127,127,.08);border:1px solid rgba(127,127,127,.16);font-size:13px;font-weight:500;gap:6px;height:32px;padding:0 10px}
    :host([data-site="chatgpt"]) button:hover{background:rgba(127,127,127,.14);border-color:rgba(127,127,127,.24)}
    :host([data-site="chatgpt"]) button[data-ready="true"]{background:rgba(47,91,255,.1);border-color:rgba(47,91,255,.24);color:#2f5bff}
    :host([data-site="chatgpt"]) svg{height:16px;width:16px}
    :host([data-site="deepseek"]) button{background:rgba(77,107,254,.07);border:1px solid rgba(77,107,254,.24);border-radius:999px;color:#4d6bfe;font-size:13px;font-weight:500;gap:6px;height:36px;padding:0 10px}
    :host([data-site="deepseek"]) button:hover{background:rgba(77,107,254,.13);border-color:rgba(77,107,254,.34)}
    :host([data-site="deepseek"]) button[data-ready="true"]{background:rgba(77,107,254,.13);color:#4d6bfe}
    :host([data-site="deepseek"]) svg{height:16px;width:16px}
    :host([data-site="claude"]) button{background:rgba(127,127,127,.07);border:1px solid rgba(127,127,127,.16);font-size:13px;font-weight:500;gap:6px;height:32px;padding:0 10px}
    :host([data-site="claude"]) button:hover{background:rgba(127,127,127,.13);border-color:rgba(127,127,127,.24)}
    :host([data-site="claude"]) button[data-ready="true"]{background:rgba(217,119,87,.1);border-color:rgba(217,119,87,.28);color:#b65335}
    :host([data-site="claude"]) svg{height:16px;width:16px}
    :host([data-site="gemini"]) button{background:rgba(26,115,232,.06);border:1px solid rgba(26,115,232,.18);color:#1a73e8;font-size:13px;font-weight:500;gap:6px;height:32px;padding:0 10px}
    :host([data-site="gemini"]) button:hover{background:rgba(26,115,232,.12);border-color:rgba(26,115,232,.28)}
    :host([data-site="gemini"]) button[data-ready="true"]{background:rgba(26,115,232,.12);color:#1a73e8}
    :host([data-site="gemini"]) svg{height:16px;width:16px}
    @media (max-width:520px){button{padding:0 9px}.label{font-size:13px}}
  </style><button type="button" aria-label="${isZh ? "规整行程到日历" : "Organize itinerary into a calendar"}">
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3v3m10-3v3M4.5 9h15M6 5h12a2 2 0 0 1 2 2v11.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="m9 14 2 2 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <span class="label"></span>
  </button>`;

  const button = shadow.querySelector("button");
  const label = shadow.querySelector(".label");
  let currentComposer = null;
  let temporaryLabelTimer = null;
  let syncFrame = null;
  let lastSharedCalendar = null;
  let lastShareUrl = null;

  const isVisible = (element) => {
    const style = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      rect.width > 0 &&
      rect.height > 0
    );
  };

  const findComposer = () => {
    for (const selector of composerSelectors) {
      const matches = [...document.querySelectorAll(selector)].filter(
        (element) => !element.closest(`#${bridgeId}`) && isVisible(element),
      );
      if (matches.length > 0) return matches.at(-1);
    }
    return null;
  };

  const latestCalendar = () => {
    const nodes = [
      ...document.querySelectorAll(
        "pre, code, [data-message-author-role='assistant'], model-response .markdown-main-panel, .model-response-text, .response-container-content",
      ),
    ];
    for (let index = nodes.length - 1; index >= 0; index -= 1) {
      const match = /BEGIN:VCALENDAR[\s\S]*?END:VCALENDAR/u.exec(
        nodes[index]?.textContent ?? "",
      );
      if (match) return match[0].trim();
    }
    return null;
  };

  const mountInGemini = (composer) => {
    const geminiInputArea = composer.closest("input-area-v2");
    if (!geminiInputArea) return false;
    host.dataset.site = "gemini";
    host.style.alignSelf = "center";
    host.style.margin = "0 2px";

    const uploadButton = geminiInputArea.querySelector(
      geminiUploadButtonSelector,
    );
    if (uploadButton) {
      const uploadControl =
        uploadButton.closest("simplified-input-menu") ??
        uploadButton.closest("gem-icon-button") ??
        uploadButton;
      if (uploadControl.parentElement) {
        uploadControl.insertAdjacentElement("afterend", host);
        return true;
      }
    }

    const sendButton = geminiInputArea.querySelector(sendButtonSelector);
    if (sendButton) {
      const sendContainer =
        sendButton.closest(".send-button-container") ?? sendButton;
      if (sendContainer.parentElement) {
        sendContainer.parentElement.insertBefore(host, sendContainer);
        return true;
      }
    }
    const actionRow = geminiInputArea.querySelector(geminiActionSelector);
    if (!actionRow) return false;
    actionRow.append(host);
    return true;
  };

  const mountInChatGpt = (composer) => {
    if (composer.id !== "prompt-textarea") return false;
    const surface = composer.closest("form") ?? composer.parentElement;
    const addAction = surface?.querySelector(
      "button[data-testid='composer-plus-btn'],button[aria-label*='Add'],button[aria-label*='attach' i],button[aria-label*='添加'],button[aria-label*='上传']",
    );
    if (!addAction?.parentElement) return false;
    host.dataset.site = "chatgpt";
    host.style.alignSelf = "center";
    host.style.margin = "0 2px";
    addAction.insertAdjacentElement("afterend", host);
    return true;
  };

  const mountInDeepSeek = (composer) => {
    if (
      !composer.matches("#chat-input") &&
      !composer.matches("textarea[placeholder*='DeepSeek']")
    ) {
      return false;
    }
    host.dataset.site = "deepseek";
    host.style.alignSelf = "center";
    host.style.margin = "0 6px 0 2px";
    let composerSurface = composer.parentElement;
    for (let depth = 0; depth < 6 && composerSurface; depth += 1) {
      const fileInput = composerSurface.querySelector("input[type='file']");
      if (fileInput?.parentElement) {
        fileInput.parentElement.insertBefore(host, fileInput);
        return true;
      }
      composerSurface = composerSurface.parentElement;
    }
    host.remove();
    return true;
  };

  const mountInClaude = (composer) => {
    if (!composer.matches(".ProseMirror[contenteditable='true']")) {
      return false;
    }

    host.dataset.site = "claude";
    host.style.alignSelf = "center";
    host.style.margin = "0 2px";
    let composerSurface = composer.parentElement;
    for (let depth = 0; depth < 8 && composerSurface; depth += 1) {
      const attachButton = composerSurface.querySelector(
        "[data-testid='chat-input-attach']",
      );
      const modelButton = composerSurface.querySelector(
        "[data-testid='model-selector-dropdown']",
      );
      const sendButton = composerSurface.querySelector(
        "[data-testid='chat-input-send']",
      );
      if (attachButton && modelButton && sendButton) {
        let actionRow = modelButton.parentElement;
        while (
          actionRow &&
          actionRow !== composerSurface &&
          (!actionRow.contains(attachButton) || !actionRow.contains(sendButton))
        ) {
          actionRow = actionRow.parentElement;
        }

        if (actionRow && !actionRow.contains(composer)) {
          let modelSlot = modelButton;
          while (
            modelSlot.parentElement &&
            modelSlot.parentElement !== actionRow
          ) {
            modelSlot = modelSlot.parentElement;
          }
          actionRow.insertBefore(host, modelSlot);
          return true;
        }
      }
      composerSurface = composerSurface.parentElement;
    }

    host.remove();
    return true;
  };

  const mountBesideComposerActions = (composer) => {
    host.dataset.site = "generic";
    host.style.alignSelf = "auto";
    host.style.margin = "0 4px";
    if (
      mountInChatGpt(composer) ||
      mountInGemini(composer) ||
      mountInDeepSeek(composer) ||
      mountInClaude(composer)
    ) {
      return;
    }

    const surface = composer.closest("form") ?? composer.parentElement;
    const sendButton = surface?.querySelector(sendButtonSelector);
    if (sendButton?.parentElement) {
      sendButton.parentElement.insertBefore(host, sendButton);
      return;
    }
    composer.insertAdjacentElement("afterend", host);
  };

  const setDefaultLabel = () => {
    const calendar = latestCalendar();
    const ready = calendar !== null;
    button.dataset.ready = String(ready);
    label.textContent = !ready
      ? isZh
        ? "规整行程"
        : "Organize trip"
      : calendar === lastSharedCalendar && lastShareUrl !== null
        ? isZh
          ? "复制日历链接"
          : "Copy calendar link"
        : isZh
          ? "获取日历链接"
          : "Get calendar link";
  };

  const setTemporaryLabel = (value) => {
    window.clearTimeout(temporaryLabelTimer);
    label.textContent = value;
    temporaryLabelTimer = window.setTimeout(() => {
      temporaryLabelTimer = null;
      setDefaultLabel();
    }, 2200);
  };

  const sync = () => {
    syncFrame = null;
    const composer = findComposer();
    if (!composer) {
      host.remove();
      currentComposer = null;
      return;
    }
    if (composer !== currentComposer || !host.isConnected) {
      currentComposer = composer;
      mountBesideComposerActions(composer);
    }
    if (temporaryLabelTimer === null) setDefaultLabel();
  };

  const scheduleSync = () => {
    if (syncFrame !== null) return;
    syncFrame = window.requestAnimationFrame(sync);
  };

  const fillComposer = (composer, value) => {
    composer.focus();
    if (composer instanceof HTMLTextAreaElement) {
      const setter = Object.getOwnPropertyDescriptor(
        HTMLTextAreaElement.prototype,
        "value",
      )?.set;
      setter?.call(composer, value);
      composer.dispatchEvent(
        new InputEvent("input", { bubbles: true, data: value }),
      );
      return;
    }

    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(composer);
    selection?.removeAllRanges();
    selection?.addRange(range);
    const inserted = document.execCommand("insertText", false, value);
    if (!inserted) composer.textContent = value;
    composer.dispatchEvent(
      new InputEvent("input", {
        bubbles: true,
        data: value,
        inputType: "insertText",
      }),
    );
  };

  const copyText = (value) => {
    if (typeof GM_setClipboard === "function") {
      GM_setClipboard(value, "text");
      return Promise.resolve();
    }
    return navigator.clipboard.writeText(value);
  };

  const createShareLink = (ics) => {
    const requestId =
      typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `request_${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
    const target = window.open(
      `${siteOrigin}/import?source=ai-assistant&action=create-share-link`,
      "reminders-work-import",
    );
    if (!target) {
      setTemporaryLabel(isZh ? "请允许弹窗" : "Allow pop-up");
      return;
    }
    let attempts = 0;
    const deliver = window.setInterval(() => {
      attempts += 1;
      target.postMessage(
        {
          type: messageType,
          action: "create-share-link",
          requestId,
          ics,
        },
        siteOrigin,
      );
      if (attempts >= 20) {
        window.clearInterval(deliver);
        setTemporaryLabel(isZh ? "发送超时" : "Timed out");
      }
    }, 500);
    const responseTimeout = window.setTimeout(() => {
      window.clearInterval(deliver);
      window.removeEventListener("message", receiveResult);
      setTemporaryLabel(isZh ? "生成超时" : "Timed out");
    }, 30_000);
    const cleanup = () => {
      window.clearInterval(deliver);
      window.clearTimeout(responseTimeout);
      window.removeEventListener("message", receiveResult);
    };
    const receiveResult = (event) => {
      if (
        event.origin !== siteOrigin ||
        event.source !== target ||
        event.data?.requestId !== requestId
      )
        return;
      if (event.data.type === acceptedType) {
        window.clearInterval(deliver);
        setTemporaryLabel(isZh ? "正在生成链接…" : "Creating link…");
        return;
      }
      if (event.data.type === shareFailedType) {
        cleanup();
        setTemporaryLabel(
          event.data.code === "AUTH_REQUIRED"
            ? isZh
              ? "请先登录"
              : "Sign in first"
            : isZh
              ? "生成失败"
              : "Create failed",
        );
        return;
      }
      if (event.data.type !== shareReadyType) return;
      try {
        const shareUrl = new URL(event.data.shareUrl);
        if (shareUrl.origin !== siteOrigin) return;
        cleanup();
        lastSharedCalendar = ics;
        lastShareUrl = shareUrl.toString();
        void copyText(lastShareUrl).then(
          () => {
            setTemporaryLabel(isZh ? "日历链接已复制" : "Calendar link copied");
          },
          () => {
            setTemporaryLabel(isZh ? "点击再次复制" : "Click to copy");
          },
        );
      } catch {
        cleanup();
        setTemporaryLabel(isZh ? "链接无效" : "Invalid link");
      }
    };
    window.addEventListener("message", receiveResult);
  };

  button.addEventListener("click", () => {
    const ics = latestCalendar();
    if (ics) {
      if (ics === lastSharedCalendar && lastShareUrl !== null) {
        void copyText(lastShareUrl).then(() => {
          setTemporaryLabel(isZh ? "日历链接已复制" : "Calendar link copied");
        });
        return;
      }
      createShareLink(ics);
      return;
    }
    const composer = currentComposer ?? findComposer();
    if (!composer) return;
    fillComposer(composer, exportPrompt);
    setTemporaryLabel(isZh ? "提示词已填入" : "Prompt inserted");
  });

  new MutationObserver(scheduleSync).observe(document.documentElement, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  window.setInterval(scheduleSync, 1200);
  scheduleSync();
})();
