type AudioContextCtor = typeof AudioContext;

interface BrowserAudioWindow {
  readonly AudioContext?: AudioContextCtor;
  readonly webkitAudioContext?: AudioContextCtor;
}

interface WakeLockNavigator {
  readonly wakeLock?: {
    request: (type: "screen") => Promise<WakeLockHandle>;
  };
}

let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as BrowserAudioWindow;
  const AudioCtx = win.AudioContext ?? win.webkitAudioContext;
  if (AudioCtx === undefined) return null;
  sharedAudioContext ??= new AudioCtx();
  return sharedAudioContext;
}

export function unlockAudioContext(): void {
  try {
    const ctx = getAudioContext();
    if (ctx?.state === "suspended") {
      void ctx.resume();
    }
  } catch {
    // Ignore audio context restrictions in headless or muted environments.
  }
}

let activeNodes: OscillatorNode[] = [];

export function stopAlertPulse(): void {
  for (const osc of activeNodes) {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // Node may already have stopped.
    }
  }
  activeNodes = [];
}

export function playAlertPulse(beepCount = 4): void {
  try {
    const ctx = getAudioContext();
    if (ctx === null) return;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }
    stopAlertPulse();

    // Standard quartz digital alarm clock / timer cadence (2048 Hz = 32768 Hz / 16):
    // crisp 100ms square-wave beeps at 200ms intervals (50% duty cycle).
    const now = ctx.currentTime + 0.01;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(5500, now);
    filter.connect(ctx.destination);

    const beepDuration = 0.1;
    const beepInterval = 0.2;
    const ramp = 0.005;
    const created: OscillatorNode[] = [];

    for (let i = 0; i < beepCount; i += 1) {
      const start = now + i * beepInterval;
      const end = start + beepDuration;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(2048, start);

      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.16, start + ramp);
      gain.gain.setValueAtTime(0.16, end - ramp);
      gain.gain.linearRampToValueAtTime(0, end);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(start);
      osc.stop(end + 0.005);
      created.push(osc);
    }
    activeNodes = created;
  } catch {
    // Ignore Web Audio errors when audio hardware is unavailable.
  }
}

export function buildAlertFaviconDataUrl(invertFrame: boolean): string {
  const bg = invertFrame ? "%23ff0033" : "%23ccff00";
  const fg = invertFrame ? "%23ccff00" : "%23000000";
  return `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' fill='${bg}' stroke='%23000000' stroke-width='8'/><path d='M28 12h8v24h-8zM28 42h8v10h-8z' fill='${fg}'/></svg>`;
}

export interface WakeLockHandle {
  release: () => Promise<void>;
}

export async function acquireScreenWakeLock(): Promise<WakeLockHandle | null> {
  if (typeof navigator === "undefined") return null;
  const nav = navigator as unknown as WakeLockNavigator;
  if (nav.wakeLock === undefined) return null;
  try {
    return await nav.wakeLock.request("screen");
  } catch {
    return null;
  }
}
