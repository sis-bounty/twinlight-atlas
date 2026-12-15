// Tiny synthesized sound effects: no audio files, everything is WebAudio.

let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function playFound(combo = 0) {
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.16, 'triangle', 0.2);
  tone(base * 1.5, 0.07, 0.22, 'triangle', 0.18);
}

export function playWrong() {
  tone(196, 0, 0.18, 'square', 0.07);
  tone(155, 0.09, 0.22, 'square', 0.07);
}

export function playHint() {
  tone(880, 0, 0.14, 'sine', 0.14);
  tone(1174, 0.1, 0.2, 'sine', 0.12);
}

export function playWin() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle', 0.2));
}

export function playTick() {
  tone(1046, 0, 0.06, 'sine', 0.06);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
