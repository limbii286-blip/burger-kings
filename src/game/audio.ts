import type { SectionId } from './types';

let ctx: AudioContext | null = null;
let enabled = true;
let lastCoinAt = 0;

let musicTimer: number | null = null;
let musicSection: SectionId = 'agriculture';
let musicActive = false;
let musicStep = 0;

export const setSound = (on: boolean) => {
  enabled = on;
  if (!on) stopMusicLoop();
  else if (musicActive) startMusicLoop();
};
export const soundOn = () => enabled;

function ac(): AudioContext | null {
  try {
    if (!ctx) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new C();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch { return null; }
}

export const unlockAudio = () => { ac(); };

function beep(freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.06, delay = 0, slideTo?: number) {
  if (!enabled) return;
  const c = ac();
  if (!c) return;
  const t = c.currentTime + delay;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function softNote(freq: number, dur: number, type: OscillatorType, vol: number) {
  if (!enabled) return;
  const c = ac();
  if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator();
  const f = c.createBiquadFilter();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  f.type = 'lowpass';
  f.frequency.setValueAtTime(950, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.04);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f).connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.03);
}

const SECTION_THEMES: Record<SectionId, { notes: number[]; tempoMs: number; type: OscillatorType; vol: number }> = {
  agriculture: { notes: [261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 392.0], tempoMs: 480, type: 'triangle', vol: 0.022 },
  feedlot: { notes: [196.0, 293.66, 246.94, 293.66, 220.0, 329.63, 246.94, 196.0], tempoMs: 520, type: 'triangle', vol: 0.02 },
  restaurant: { notes: [349.23, 440.0, 523.25, 440.0, 392.0, 493.88, 587.33, 493.88], tempoMs: 360, type: 'sine', vol: 0.022 },
  hq: { notes: [220.0, 277.18, 329.63, 415.3, 329.63, 277.18, 246.94, 329.63], tempoMs: 580, type: 'sine', vol: 0.018 },
};

function stopMusicLoop() {
  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

function startMusicLoop() {
  stopMusicLoop();
  if (!enabled || !musicActive) return;
  const theme = SECTION_THEMES[musicSection];
  musicTimer = window.setInterval(() => {
    if (!enabled || !musicActive) return;
    const t = SECTION_THEMES[musicSection];
    const note = t.notes[musicStep % t.notes.length];
    softNote(note, t.tempoMs / 1000 * 0.9, t.type, t.vol);
    musicStep++;
  }, theme.tempoMs);
}

export function setMusicSection(section: SectionId, active: boolean) {
  const changed = section !== musicSection || active !== musicActive;
  musicSection = section;
  musicActive = active;
  if (!active || !enabled) {
    stopMusicLoop();
    return;
  }
  if (changed || musicTimer === null) {
    musicStep = 0;
    startMusicLoop();
  }
}

export const playClick = () => beep(520, 0.07, 'triangle', 0.05);
export const playCoin = () => {
  const now = performance.now();
  if (now - lastCoinAt < 650) return;
  lastCoinAt = now;
  beep(784, 0.14, 'sine', 0.022);
  beep(1046.5, 0.18, 'triangle', 0.018, 0.06);
};
export const playMoo = () => beep(180, 0.45, 'triangle', 0.035, 0, 125);
export const playSizzle = () => beep(1800, 0.12, 'triangle', 0.012);
export const playSparkle = () => { [660, 880, 1100].forEach((f, i) => beep(f, 0.12, 'sine', 0.035, i * 0.07)); };
export const playWarn = () => { beep(300, 0.15, 'triangle', 0.035); beep(240, 0.2, 'triangle', 0.035, 0.16); };
export const playMonthChime = () => { beep(784, 0.15, 'sine', 0.035); beep(988, 0.25, 'sine', 0.035, 0.12); };
export const playBad = () => beep(220, 0.45, 'triangle', 0.045, 0, 90);
