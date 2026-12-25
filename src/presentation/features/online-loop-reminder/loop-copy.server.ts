import type { CapabilityLocale } from "../../../content/capability-presets";
import type { LoopStageCopy } from "./loop-timer-state";
import type { XFollowCopy } from "./x-follow-config";

const LOOP_COPY: Record<CapabilityLocale, LoopStageCopy> = {
  en: {
    heading: "Online Loop Reminder",
    scheduledHeading: "Scheduled Email & Push Reminder",
    tabListLabel: "Reminder mode",
    tabLoop: "Loop timer",
    tabScheduled: "Scheduled alert",
    reminderLabel: "Reminder",
    reminderPlaceholder: "Stand up, hydrate & look away",
    defaultAlertTitle: "TIME IS UP — TAKE ACTION NOW",
    standby: "Standby",
    paused: "Paused",
    tension: "T-10s Tension",
    running: "Active",
    cyclePrefix: "CYCLE",
    everyUnit: "EVERY {m} MIN",
    oneShotUnit: "ONE-SHOT · {m} MIN",
    customLabel: "Custom minutes",
    customUnit: "min",
    repeatOn: "Repeat ∞ ON",
    repeatOff: "Repeat OFF",
    cadenceAck: "Next after dismiss",
    cadenceStrict: "Strict cadence",
    soundOn: "Sound ON",
    soundOff: "Muted",
    safeMotionOn: "Calm motion",
    safeMotionOff: "Full shock",
    startLoop: "Start {m}m Loop",
    startOnce: "Start {m}m Timer",
    pause: "Pause",
    resume: "Resume",
    reset: "Reset",
    preview5s: "⚡ Preview 5s Contrast",
    tickerPrimary: "TIME EXPIRED // FOCUS INTERRUPT",
    tickerDanger: "ACTION REQUIRED IMMEDIATELY",
    takeoverEyebrowLoop: "PRIORITY ALERT // CYCLE {c} · EVERY {m}M",
    takeoverEyebrowOnce: "PRIORITY ALERT // {m}M TIMER EXPIRED",
    overdueSuffix: "OVERDUE",
    acknowledgeNext: "ACKNOWLEDGE · START CYCLE {c} [SPACE]",
    acknowledgeOnce: "DISMISS ALERT [SPACE]",
    stopLoop: "STOP LOOP [ESC]",
    shortcutHint: "SPACE / ENTER: NEXT CYCLE · ESC: STOP",
    tabAlertTitle: "🔴 [TIME UP] {t} ({o})",
    tabAlertAlt: "⚠️ [CYCLE {c}] ACTION REQUIRED",
    newReminder: "New reminder",
    reviewStatus: "Review",
    draftStatus: "Draft",
    addItem: "+ Add",
    removeItem: "Remove",
    intervalHeading: "Interval",
    prefsHeading: "Preferences",
    audioNoticeOn:
      "Sound alert: plays a classic 2048 Hz digital alarm beep when time is up. Keep this tab unmuted.",
    audioNoticeOff:
      "Muted: triggers fullscreen high-contrast visual takeover only (no sound).",
    testSound: "Test sound",
    nextRingAt: "Next ring {t}",
    completedCount: "{c} done",
    notifyOff: "Desktop alert: OFF",
    notifyOn: "Desktop alert: ON",
    notifyDenied: "Desktop alert blocked",
    wakeLockActive: "Screen stays awake",
    standbyShortcuts: "Space: dismiss · Esc: reset",
    marqueeAriaLabel: "Active reminders ticker",
  },
  "zh-CN": {
    heading: "在线循环提醒",
    scheduledHeading: "定时邮件 / 浏览器推送提醒",
    tabListLabel: "提醒模式",
    tabLoop: "循环倒计时",
    tabScheduled: "定时邮件/推送",
    reminderLabel: "提醒事项",
    reminderPlaceholder: "起身喝水、远眺放松、活动肩颈",
    defaultAlertTitle: "时间到 · 立即行动",
    standby: "静默待命",
    paused: "已暂停",
    tension: "最后 10 秒预警",
    running: "循环专注中",
    cyclePrefix: "第 {c} 轮",
    everyUnit: "每 {m} 分钟循环",
    oneShotUnit: "单次倒计时 · {m} 分钟",
    customLabel: "自定义分钟",
    customUnit: "分钟",
    repeatOn: "循环开启 ↻",
    repeatOff: "仅提醒一次",
    cadenceAck: "确认后开下一轮",
    cadenceStrict: "严格整点节拍",
    soundOn: "提示音开",
    soundOff: "静音",
    safeMotionOn: "防强闪已开",
    safeMotionOff: "究极动效",
    startLoop: "开始每 {m} 分钟循环",
    startOnce: "开始 {m} 分钟倒计时",
    pause: "暂停",
    resume: "继续",
    reset: "重置",
    preview5s: "⚡ 5 秒预览究极反差",
    tickerPrimary: "提醒时间到 // 立即中断当前工作",
    tickerDanger: "请立即处理 · ACTION REQUIRED",
    takeoverEyebrowLoop: "高能接管 // 第 {c} 轮 · 每 {m} 分钟循环",
    takeoverEyebrowOnce: "高能接管 // {m} 分钟倒计时结束",
    overdueSuffix: "已超时",
    acknowledgeNext: "拍停 · 开启第 {c} 轮 [SPACE]",
    acknowledgeOnce: "拍停关闭提醒 [SPACE]",
    stopLoop: "结束循环 [ESC]",
    shortcutHint: "空格 / 回车：开启下一轮 · ESC：结束循环",
    tabAlertTitle: "🔴 [到点!] {t} ({o})",
    tabAlertAlt: "⚠️ [第 {c} 轮] 立即处理",
    newReminder: "新提醒",
    reviewStatus: "确认",
    draftStatus: "草稿",
    addItem: "+ 加入字幕",
    removeItem: "移除",
    intervalHeading: "循环间隔",
    prefsHeading: "提醒设置",
    audioNoticeOn:
      "声音提示：到点将播放 2048 Hz 经典电子闹钟告警音，请保持本标签页未静音。",
    audioNoticeOff:
      "当前已静音：到点仅触发全屏高对比视觉接管，不会播放提示音。",
    testSound: "试听提示音",
    nextRingAt: "预计 {t} 响铃",
    completedCount: "已完成 {c} 轮",
    notifyOff: "系统弹窗通知：关",
    notifyOn: "系统弹窗通知：开",
    notifyDenied: "系统通知被拦截",
    wakeLockActive: "屏幕防休眠中",
    standbyShortcuts: "快捷键：Space 拍停 · Esc 重置",
    marqueeAriaLabel: "提醒事项滚动字幕",
  },
};

export function getOnlineLoopCopy(locale: CapabilityLocale): LoopStageCopy {
  return LOOP_COPY[locale];
}

const X_FOLLOW_STAGE_OVERRIDES: Record<
  CapabilityLocale,
  Pick<
    LoopStageCopy,
    | "heading"
    | "reminderPlaceholder"
    | "defaultAlertTitle"
    | "preview5s"
    | "tickerPrimary"
  >
> = {
  en: {
    heading: "X Follow Cooldown Timer",
    reminderPlaceholder: "Cooldown ready · switch to open X tab",
    defaultAlertTitle: "COOLDOWN READY · SWITCH TO OPEN X TAB",
    preview5s: "⚡ Preview 5s + 2s Tab Switch",
    tickerPrimary: "X FOLLOW COOLDOWN READY // SWITCHING TO OPEN X TAB",
  },
  "zh-CN": {
    heading: "X关注冷却计时",
    reminderPlaceholder: "冷却结束 · 切回 Chrome 已打开的 X 页面继续操作",
    defaultAlertTitle: "冷却时间到 · 切回已打开的 X 标签页",
    preview5s: "⚡ 5 秒预览 + 2 秒切已有 X 标签页",
    tickerPrimary: "X 关注冷却结束 // 即将切换至 Chrome 已打开的 X 页面",
  },
};

const X_FOLLOW_COPY: Record<CapabilityLocale, XFollowCopy> = {
  en: {
    targetLabel: "Preferred open X tab or @handle",
    targetPlaceholder: "https://x.com/home or @username",
    quickHome: "Following",
    quickNotifications: "Notifications",
    quickLists: "Lists",
    autoSwitchOn: "2s Switch Open X Tab: ON",
    autoSwitchOff: "Auto Tab Switch: OFF",
    bridgeConnected:
      "Desktop Chrome extension connected · {n} open X tab(s) ready. Returning to this tab auto-restarts the next loop.",
    bridgeDisconnected:
      "Desktop Chrome requires the Reminders.work extension to focus an already-open X tab and auto-restart when you return.",
    bridgeInstallLink: "Download extension v0.4.0",
    bridgeRecheck: "Recheck",
    switchingCountdown: "SWITCHING TO OPEN X TAB IN {s}S…",
    switchedNotice:
      "FOCUSED OPEN X TAB IN CHROME · RETURN HERE TO AUTO-START NEXT LOOP",
    noOpenTabNotice:
      "NO OPEN X.COM TAB FOUND IN CHROME — OPEN AN X TAB FIRST, THEN CLICK SWITCH.",
    noExtensionNotice:
      "CHROME EXTENSION NOT DETECTED — LOAD THE REMINDERS.WORK EXTENSION TO SWITCH EXISTING TABS.",
    switchNow: "SWITCH TO OPEN X TAB NOW",
    cancelAutoSwitch: "CANCEL SWITCH",
    mobileNotice:
      "Mobile mode: shows fullscreen alert for 5s, then automatically restarts the next loop.",
    desktopOtherNotice:
      "Auto-switching an open X tab and return-to-restart require Desktop Chrome with the Reminders.work extension.",
    mobileAutoRestartCountdown: "MOBILE ALERT · RESTARTING NEXT LOOP IN {s}S…",
    holdMobileAlert: "HOLD ALERT",
    previewMobile: "⚡ Preview 5s + 5s Auto Loop",
  },
  "zh-CN": {
    targetLabel: "优先匹配的已打开 X 页面或 @账号",
    targetPlaceholder: "https://x.com/home 或 @用户名",
    quickHome: "关注时间线",
    quickNotifications: "互动通知",
    quickLists: "列表",
    autoSwitchOn: "2 秒切已有 X 标签页：开",
    autoSwitchOff: "自动切标签页：关",
    bridgeConnected:
      "电脑版 Chrome 扩展已连接 · 已检测到 {n} 个打开的 X 标签页（切过去后，切回本页即自动开启下一轮循环）",
    bridgeDisconnected:
      "仅电脑版 Chrome 加载本站扩展后，可到点 2 秒切到已有 X 标签页，并在切回本页时自动重启下一轮循环计时。",
    bridgeInstallLink: "下载 Chrome 扩展 v0.4.0",
    bridgeRecheck: "重新检测",
    switchingCountdown: "{s} 秒后切换至 Chrome 已打开的 X 标签页…",
    switchedNotice:
      "已切换至 Chrome 中的 X 标签页 · 切回本页后将自动开始下一轮循环计时",
    noOpenTabNotice:
      "Chrome 中当前没有已打开的 x.com 标签页，请先打开 X 后再点切换。",
    noExtensionNotice:
      "未检测到 Chrome 扩展：请先在 chrome://extensions 加载本站扩展，才能切换已打开的标签页。",
    switchNow: "立即切到已打开的 X 标签页",
    cancelAutoSwitch: "取消自动切换",
    mobileNotice:
      "移动端模式：到点全屏高对比展示 5 秒后，自动开启下一轮循环计时。",
    desktopOtherNotice:
      "自动切换已有 X 标签页与切回重计仅支持电脑版 Chrome 浏览器（需加载本站扩展）。",
    mobileAutoRestartCountdown: "移动端高能提示 · {s} 秒后自动开启下一轮循环…",
    holdMobileAlert: "保持提醒画面",
    previewMobile: "⚡ 5 秒预览 + 5 秒展示后循环",
  },
};

export function getXFollowStageCopy(locale: CapabilityLocale): {
  readonly loopCopy: LoopStageCopy;
  readonly xFollowCopy: XFollowCopy;
} {
  return {
    loopCopy: {
      ...LOOP_COPY[locale],
      ...X_FOLLOW_STAGE_OVERRIDES[locale],
    },
    xFollowCopy: X_FOLLOW_COPY[locale],
  };
}
