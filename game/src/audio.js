// audio.js — tiny WebAudio bleeps, synthesised on the spot. No audio files,
// no network. The context is created lazily on the first user gesture.

let ctx = null;
let unlocked = false; // true once a real user gesture has opened audio

export function ensureAudio() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

// Call from a user gesture only: marks audio as unlocked for later sounds
// (the win fanfare plays in the frame loop, not in a gesture handler).
export function unlockAudio() {
  ensureAudio();
  unlocked = !!ctx;
}

export function audioUnlocked() { return unlocked; }

function tone(freq, dur, type, gain, when = 0, slideTo = null) {
  const c = ensureAudio();
  if (!c) return;
  const t0 = c.currentTime + when;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playBlip() { tone(520, 0.07, 'sine', 0.06); }
export function playStep() { tone(180, 0.05, 'triangle', 0.03); }
export function playPickup() { tone(660, 0.09, 'sine', 0.08); tone(880, 0.12, 'sine', 0.08, 0.08); }
export function playPour() { tone(300, 0.5, 'sine', 0.05, 0, 140); tone(420, 0.3, 'triangle', 0.04, 0.15, 220); }
export function playWipe() { tone(900, 0.08, 'triangle', 0.04); tone(1100, 0.08, 'triangle', 0.04, 0.09); tone(1300, 0.1, 'triangle', 0.04, 0.18); }
export function playStrike() { tone(1400, 0.06, 'square', 0.05); tone(980, 0.4, 'sine', 0.09, 0.05, 1400); }
export function playHorn() {
  // A ship's horn answering from the sea: low and long.
  tone(98, 1.4, 'sawtooth', 0.07, 0, 92);
  tone(147, 1.4, 'sawtooth', 0.05, 0.05, 138);
  tone(196, 0.9, 'sine', 0.08, 0.1);
}
export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'sine', 0.09, i * 0.12));
}
