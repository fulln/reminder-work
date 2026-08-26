import { expect, test, type Page } from "@playwright/test";
import { resolve } from "node:path";

const bridgeScript = resolve("integrations/ai-assistant-bridge.js");

const mountMockAssistant = async (page: Page) => {
  await page.setContent(`
    <!doctype html>
    <html>
      <head>
        <style>
          body { background: #f1f4f9; color: #202124; font-family: Arial, sans-serif; margin: 0; }
          main { margin: 110px auto; width: min(880px, calc(100% - 40px)); }
          h1 { font-size: 44px; font-weight: 500; margin: 0 0 38px; }
          form { background: white; border: 1px solid #d8dce3; border-radius: 30px; box-shadow: 0 4px 14px #1f293714; padding: 20px 22px 12px; }
          textarea { border: 0; box-sizing: border-box; color: #3c4043; display: block; font: 22px/1.4 inherit; height: 82px; outline: none; resize: none; width: 100%; }
          .actions { align-items: center; display: flex; gap: 8px; min-height: 40px; }
          .tool, .send { background: transparent; border: 0; border-radius: 999px; color: #202124; font: 600 14px Arial; height: 36px; padding: 0 12px; }
          .send { background: #e8eefc; margin-left: auto; }
        </style>
      </head>
      <body>
        <main>
          <h1>Hi there</h1>
          <form>
            <textarea id="prompt-textarea" placeholder="Ask anything"></textarea>
            <div class="actions">
              <button class="tool add-files" type="button" aria-label="Add files">＋</button>
              <button class="tool native-tools" type="button">Tools</button>
              <button class="send" data-testid="send-button" type="button">Send</button>
            </div>
          </form>
          <section id="conversation"></section>
        </main>
      </body>
    </html>
  `);
  await page.addScriptTag({ path: bridgeScript });
};

const mountGeminiAssistant = async (page: Page) => {
  await page.setContent(`
    <!doctype html>
    <html>
      <head>
        <style>
          input-area-v2 { display: block; margin: 120px auto; width: 720px; }
          .input-area-container { background: white; border: 1px solid #d8dce3; border-radius: 28px; padding: 18px; }
          rich-textarea { display: block; min-height: 72px; overflow: hidden; }
          .ql-editor { min-height: 64px; }
          .input-area-buttons { align-items: center; display: flex; gap: 8px; }
          .send-button-container { display: flex; margin-left: auto; }
          button { height: 36px; }
        </style>
      </head>
      <body>
        <input-area-v2>
          <div class="input-area-container">
            <rich-textarea>
              <div
                class="ql-editor textarea new-input-ui"
                contenteditable="true"
                role="textbox"
                aria-label="Enter a prompt here"
              ></div>
            </rich-textarea>
            <div class="input-area-buttons">
              <button type="button" aria-label="Add files">＋</button>
              <div class="send-button-container">
                <button
                  class="mat-mdc-icon-button send-button"
                  type="button"
                  aria-label="Send message"
                >↑</button>
              </div>
            </div>
          </div>
        </input-area-v2>
        <model-response><div class="markdown-main-panel"></div></model-response>
      </body>
    </html>
  `);
  await page.addScriptTag({ path: bridgeScript });
};

const mountRedesignedGeminiAssistant = async (page: Page) => {
  await page.setContent(`
    <!doctype html>
    <html>
      <head>
        <style>
          input-area-v2 { display: block; margin: 120px auto; width: 720px; }
          .input-area { background: white; border: 1px solid #d8dce3; border-radius: 32px; padding: 14px; }
          .text-input-field { align-items: center; display: grid; gap: 8px; grid-template-columns: auto 1fr auto; }
          .leading-actions-wrapper { align-items: center; display: flex; }
          .simplified-input-menu { display: block; }
          rich-textarea { display: block; min-width: 0; }
          .ql-editor { min-height: 32px; }
          button { height: 32px; }
        </style>
      </head>
      <body>
        <input-area-v2>
          <div class="input-area is-zero-state children-ready">
            <div class="text-input-field simplified-input-area">
              <div class="leading-actions-wrapper has-model-picker">
                <simplified-input-menu class="simplified-input-menu">
                  <div class="simplified-input-menu-container">
                    <span>
                      <gem-icon-button>
                        <button type="button" aria-label="Upload and tools">＋</button>
                      </gem-icon-button>
                    </span>
                  </div>
                </simplified-input-menu>
              </div>
              <rich-textarea>
                <div
                  class="ql-editor ql-blank textarea new-input-ui"
                  contenteditable="true"
                  role="textbox"
                  aria-label="Enter a prompt here"
                ></div>
              </rich-textarea>
              <div class="trailing-actions-wrapper">
                <button type="button" data-test-id="bard-mode-menu-button">Flash</button>
                <button type="button" aria-label="Voice input">Mic</button>
              </div>
            </div>
          </div>
        </input-area-v2>
      </body>
    </html>
  `);
  await page.addScriptTag({ path: bridgeScript });
};

const mountDeepSeekAssistant = async (page: Page) => {
  await page.setContent(`
    <!doctype html>
    <html>
      <head>
        <style>
          .deepseek-composer { border: 1px solid #d8dce3; border-radius: 24px; margin: 120px auto; padding: 14px; width: 720px; }
          #chat-input { border: 0; display: block; height: 72px; width: 100%; }
          .toolbar, .left-actions, .right-actions { align-items: center; display: flex; gap: 8px; }
          .right-actions { margin-left: auto; }
          .send-stack { align-items: center; display: flex; }
          [role="button"] { align-items: center; display: inline-flex; height: 36px; justify-content: center; min-width: 36px; }
        </style>
      </head>
      <body>
        <div class="deepseek-composer">
          <textarea id="chat-input" placeholder="Message DeepSeek"></textarea>
          <div class="toolbar">
            <div class="left-actions">
              <button type="button">DeepThink</button>
              <button type="button">Search</button>
            </div>
            <div class="right-actions">
              <div class="attachment" role="button" aria-label="Upload file">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m8.5 12.5 6.75-6.75a3.18 3.18 0 0 1 4.5 4.5L11 19a5 5 0 0 1-7.07-7.07l8.49-8.49" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                </svg>
              </div>
              <input type="file" hidden />
              <div class="send-stack">
                <div
                  class="ds-button ds-button--primary ds-button--filled ds-button--circle send"
                  role="button"
                  aria-label="Send"
                >↑</div>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  `);
  await page.addScriptTag({ path: bridgeScript });
};

const mountClaudeAssistant = async (page: Page) => {
  await page.setContent(`
    <!doctype html>
    <html>
      <head>
        <style>
          body { background: #f7f7f5; color: #181817; font-family: Arial, sans-serif; }
          .claude-composer { border: 1px solid #c8c8c4; border-radius: 22px; margin: 120px auto; padding: 18px 20px 12px; width: 720px; }
          .ProseMirror { min-height: 320px; white-space: pre-wrap; }
          .claude-toolbar, .claude-left-actions, .claude-model-slot { align-items: center; display: flex; gap: 8px; }
          .claude-spacer { flex: 1; }
          button { border: 0; border-radius: 999px; height: 36px; }
          .send { background: #c96442; color: white; width: 36px; }
        </style>
      </head>
      <body>
        <div class="claude-composer">
          <div class="ProseMirror" contenteditable="true" role="textbox">Finalized trip details</div>
          <div class="claude-toolbar">
            <div class="claude-left-actions">
              <button data-testid="chat-input-attach" type="button" aria-label="Add content">＋</button>
              <button type="button">Chat</button>
              <button type="button">Cowork</button>
            </div>
            <div class="claude-spacer"></div>
            <div class="claude-model-slot">
              <button data-testid="model-selector-dropdown" type="button">Sonnet 5</button>
            </div>
            <div class="claude-microphone-slot">
              <button class="microphone" type="button" aria-label="Voice mode">◉</button>
            </div>
            <div class="claude-send-slot">
              <button class="send" data-testid="chat-input-send" type="submit" aria-label="Send message">↑</button>
            </div>
          </div>
        </div>
      </body>
    </html>
  `);
  await page.addScriptTag({ path: bridgeScript });
};

test("embeds a single itinerary action in the AI composer toolbar", async ({
  page,
}) => {
  await mountMockAssistant(page);

  const bridge = page.locator("#reminders-work-ai-bridge");
  await expect(bridge).toBeVisible();
  await expect(bridge.locator("button")).toHaveText("Organize trip");
  await expect(bridge).toHaveAttribute("data-site", "chatgpt");
  await expect(bridge.locator("xpath=..")).toHaveClass("actions");
  await expect(bridge).toHaveCSS("position", "static");
  await expect(
    page.locator(".add-files + #reminders-work-ai-bridge"),
  ).toHaveCount(1);
  await expect(
    page.locator("#reminders-work-ai-bridge + .native-tools"),
  ).toHaveCount(1);
  await expect(page.locator(".add-files")).toBeVisible();

  await bridge.locator("button").click();
  await expect(page.locator("#prompt-textarea")).toHaveValue(
    /Convert the travel arrangements we already finalized/,
  );
  await expect(bridge.locator("button")).toHaveText("Prompt inserted");
});

test("mounts beside Gemini input-area-v2 actions instead of inside rich-textarea", async ({
  page,
}) => {
  await mountGeminiAssistant(page);

  const bridge = page.locator("#reminders-work-ai-bridge");
  await expect(bridge).toBeVisible();
  await expect(bridge.locator("xpath=..")).toHaveClass("input-area-buttons");
  await expect(
    page.locator("rich-textarea #reminders-work-ai-bridge"),
  ).toHaveCount(0);

  await bridge.locator("button").click();
  await expect(page.locator(".ql-editor")).toContainText(
    "Convert the travel arrangements we already finalized",
  );

  await page.locator("model-response .markdown-main-panel").evaluate((node) => {
    node.textContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
UID:gemini-trip-1
SUMMARY:Train to Kyoto
DTSTART:20260820T090000Z
END:VEVENT
END:VCALENDAR`;
  });
  await expect(bridge.locator("button")).toHaveText("Get calendar link");
});

test("mounts beside Gemini's redesigned upload control before a send button exists", async ({
  page,
}) => {
  await mountRedesignedGeminiAssistant(page);

  const bridge = page.locator("#reminders-work-ai-bridge");
  await expect(bridge).toBeVisible();
  await expect(bridge).toHaveAttribute("data-site", "gemini");
  await expect(bridge.locator("xpath=..")).toHaveClass(
    /leading-actions-wrapper/,
  );
  await expect(
    page.locator(".simplified-input-menu + #reminders-work-ai-bridge"),
  ).toHaveCount(1);
  await expect(page.locator(".send-button-container")).toHaveCount(0);
  await expect(
    page.locator("rich-textarea #reminders-work-ai-bridge"),
  ).toHaveCount(0);

  await bridge.locator("button").click();
  await expect(page.locator(".ql-editor")).toContainText(
    "Convert the travel arrangements we already finalized",
  );
});

test("mounts beside the DeepSeek attachment action", async ({ page }) => {
  await mountDeepSeekAssistant(page);

  const bridge = page.locator("#reminders-work-ai-bridge");
  await expect(bridge).toBeVisible();
  await expect(page.locator(".attachment")).toBeVisible();
  await expect(bridge).toHaveAttribute("data-site", "deepseek");
  await expect(bridge.locator("xpath=..")).toHaveClass("right-actions");
  await expect(
    page.locator(".attachment + #reminders-work-ai-bridge"),
  ).toHaveCount(1);
  await expect(
    page.locator("#reminders-work-ai-bridge ~ .send-stack"),
  ).toHaveCount(1);
  await expect(bridge.locator("button")).toHaveCSS("height", "36px");
  await expect(bridge.locator("button")).toHaveCSS("border-radius", "999px");
  await expect
    .poll(async () => {
      const attachmentBox = await page.locator(".attachment").boundingBox();
      const bridgeBox = await bridge.boundingBox();
      if (attachmentBox === null || bridgeBox === null) {
        return Number.POSITIVE_INFINITY;
      }
      return Math.abs(
        attachmentBox.y +
          attachmentBox.height / 2 -
          (bridgeBox.y + bridgeBox.height / 2),
      );
    })
    .toBeLessThanOrEqual(1);
  await expect
    .poll(async () => {
      const bridgeBox = await bridge.boundingBox();
      const sendBox = await page.locator(".send-stack").boundingBox();
      if (bridgeBox === null || sendBox === null) return 0;
      return sendBox.x - (bridgeBox.x + bridgeBox.width);
    })
    .toBeGreaterThanOrEqual(14);

  await bridge.locator("button").click();
  await expect(page.locator("#chat-input")).toHaveValue(
    /Convert the travel arrangements we already finalized/,
  );
});

test("mounts in the Claude bottom toolbar instead of the prompt body", async ({
  page,
}) => {
  await mountClaudeAssistant(page);

  const bridge = page.locator("#reminders-work-ai-bridge");
  await expect(bridge).toBeVisible();
  await expect(bridge).toHaveAttribute("data-site", "claude");
  await expect(bridge.locator("xpath=..")).toHaveClass("claude-toolbar");
  await expect(
    page.locator(".ProseMirror #reminders-work-ai-bridge"),
  ).toHaveCount(0);
  await expect(
    page.locator(".claude-spacer + #reminders-work-ai-bridge"),
  ).toHaveCount(1);
  await expect(
    page.locator("#reminders-work-ai-bridge + .claude-model-slot"),
  ).toHaveCount(1);
  await expect
    .poll(async () => {
      const bridgeBox = await bridge.boundingBox();
      const microphoneBox = await page.locator(".microphone").boundingBox();
      if (bridgeBox === null || microphoneBox === null) {
        return Number.POSITIVE_INFINITY;
      }
      return Math.abs(
        bridgeBox.y +
          bridgeBox.height / 2 -
          (microphoneBox.y + microphoneBox.height / 2),
      );
    })
    .toBeLessThanOrEqual(1);
});

test("changes the composer action when an AI calendar is ready", async ({
  page,
}) => {
  await mountMockAssistant(page);
  await page.locator("#conversation").evaluate((conversation) => {
    conversation.innerHTML = `<pre>BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
UID:trip-1
SUMMARY:Airport transfer
DTSTART:20260820T090000Z
END:VEVENT
END:VCALENDAR</pre>`;
  });

  await expect(page.locator("#reminders-work-ai-bridge button")).toHaveText(
    "Get calendar link",
  );
});

test("creates and copies the returned calendar URL with one click", async ({
  context,
  page,
}) => {
  await context.route("https://reminders.work/import**", async (route) => {
    await route.fulfill({
      contentType: "text/html",
      body: `<script>
        window.addEventListener("message", (event) => {
          const requestId = event.data.requestId;
          event.source.postMessage({
            type: "reminders-work:assistant-calendar-accepted",
            requestId,
          }, "*");
          event.source.postMessage({
            type: "reminders-work:assistant-calendar-share-ready",
            requestId,
            shareUrl: "https://reminders.work/import?url=https%3A%2F%2Freminders.work%2Ffeed%2Fcal_test.ics",
          }, "*");
        });
      </script>`,
    });
  });
  await mountMockAssistant(page);
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: (value: string) => {
          (window as Window & { __copiedTripUrl?: string }).__copiedTripUrl =
            value;
          return Promise.resolve();
        },
      },
    });
    const conversation = document.querySelector("#conversation");
    if (conversation === null) throw new Error("Missing conversation fixture");
    conversation.innerHTML = `<pre>BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
UID:trip-1
SUMMARY:Airport transfer
DTSTART:20260820T090000Z
END:VEVENT
END:VCALENDAR</pre>`;
  });

  await expect(page.locator("#reminders-work-ai-bridge button")).toHaveText(
    "Get calendar link",
  );
  const popupPromise = page.waitForEvent("popup");
  await page.locator("#reminders-work-ai-bridge button").click();
  const popup = await popupPromise;
  await popup.waitForLoadState("domcontentloaded");

  await expect
    .poll(() =>
      page.evaluate(
        () => (window as Window & { __copiedTripUrl?: string }).__copiedTripUrl,
      ),
    )
    .toContain(
      "/import?url=https%3A%2F%2Freminders.work%2Ffeed%2Fcal_test.ics",
    );
  await expect(page.locator("#reminders-work-ai-bridge button")).toHaveText(
    "Calendar link copied",
  );
});
