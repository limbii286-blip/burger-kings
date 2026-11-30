let ctx: AudioContext | null = null;
let enabled = true;

export const setSound = (on: boolean) => { enabled = on; };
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

export const playClick = () => beep(520, 0.07, 'triangle', 0.05);
export const playCoin = () => { beep(880, 0.08, 'square', 0.025); beep(1320, 0.12, 'square', 0.025, 0.07); };
export const playMoo = () => beep(180, 0.5, 'sawtooth', 0.04, 0, 120);
export const playSizzle = () => beep(2400, 0.15, 'sawtooth', 0.01);
export const playSparkle = () => { [660, 880, 1100].forEach((f, i) => beep(f, 0.12, 'sine', 0.04, i * 0.07)); };
export const playWarn = () => { beep(300, 0.15, 'square', 0.04); beep(240, 0.2, 'square', 0.04, 0.16); };
export const playMonthChime = () => { beep(784, 0.15, 'sine', 0.04); beep(988, 0.25, 'sine', 0.04, 0.12); };
export const playBad = () => beep(220, 0.5, 'sawtooth', 0.05, 0, 80);
