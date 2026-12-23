const SOUNDS = {
  hover: { type: "sine", freq: 320, volume: 0.03, duration: 0.08 },
  click: { type: "sine", freq: 520, volume: 0.04, duration: 0.08 },
  open: { type: "triangle", freq: 440, volume: 0.03, duration: 0.12 },
  close: { type: "triangle", freq: 260, volume: 0.03, duration: 0.1 },
};

const STORAGE_KEY = "sound-enabled";
let audioCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled() {
  if (typeof window === "undefined") return true;
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === null ? true : saved === "true";
}

export function setSoundEnabled(value) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, String(value));
}

export function playSound(name = "click", force = false) {
  if (typeof window === "undefined") return;
  if (!force && !isSoundEnabled()) return;

  const sound = SOUNDS[name] ?? SOUNDS.click;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    osc.type = sound.type;
    osc.frequency.setValueAtTime(sound.freq, now);

    // Fade-in curtíssimo (2ms) evita aquele "estalo" no começo do som
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(sound.volume, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + sound.duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + sound.duration);
  } catch {
    // ignora silenciosamente
  }
}
