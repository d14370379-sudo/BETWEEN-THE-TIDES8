import type { BgId } from "./types";

/**
 * 以 WebAudio 即時合成的極簡氛圍音，不需要任何音檔。
 * 只有兩個聲部：低頻持續音與一個緩慢移動的五度，音量刻意壓得很低。
 */

type Ctx = AudioContext & { __chaosheng?: boolean };

let ctx: Ctx | null = null;
let master: GainNode | null = null;
let padGain: GainNode | null = null;
let oscA: OscillatorNode | null = null;
let oscB: OscillatorNode | null = null;
let lfo: OscillatorNode | null = null;
let currentMood: BgId | null = null;
let bgmOn = true;
let sfxOn = true;

const MOOD_CHORDS: Record<BgId, [number, number]> = {
  record: [146.83, 220.0],
  seawall: [110.0, 164.81],
  hall: [130.81, 196.0],
  workshop: [123.47, 185.0],
  radio: [116.54, 174.61],
  rain: [98.0, 146.83],
  apartment: [138.59, 207.65],
  stage: [130.81, 174.61],
  dawn: [164.81, 246.94],
};

function ensureContext(): Ctx | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AudioCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return null;
    ctx = new AudioCtor() as Ctx;
    master = ctx.createGain();
    master.gain.value = 0.6;
    master.connect(ctx.destination);
    padGain = ctx.createGain();
    padGain.gain.value = 0;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 620;
    padGain.connect(filter);
    filter.connect(master);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function setAudioEnabled(opts: { bgm?: boolean; sfx?: boolean }) {
  if (typeof opts.bgm === "boolean") {
    bgmOn = opts.bgm;
    if (!bgmOn) stopAmbience();
  }
  if (typeof opts.sfx === "boolean") sfxOn = opts.sfx;
}

export function playClick(volume = 0.05) {
  if (!sfxOn) return;
  const c = ensureContext();
  if (!c || !master) return;
  const t = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(880, t);
  osc.frequency.exponentialRampToValueAtTime(440, t + 0.06);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t);
  osc.stop(t + 0.18);
}

export function playChime() {
  if (!sfxOn) return;
  const c = ensureContext();
  if (!c || !master) return;
  const dest = master;
  const notes = [523.25, 659.25, 783.99];
  notes.forEach((freq, i) => {
    const t = c.currentTime + i * 0.09;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.035, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(t);
    osc.stop(t + 1);
  });
}

export function startAmbience(mood: BgId) {
  if (!bgmOn) return;
  const c = ensureContext();
  if (!c || !padGain) return;
  if (currentMood === mood) return;
  const pad = padGain;
  const [base, fifth] = MOOD_CHORDS[mood] ?? MOOD_CHORDS.record;

  if (oscA && oscB) {
    // 已經在播放：平滑滑向新和聲
    oscA.frequency.linearRampToValueAtTime(base, c.currentTime + 2.5);
    oscB.frequency.linearRampToValueAtTime(fifth, c.currentTime + 2.5);
    currentMood = mood;
    return;
  }

  oscA = c.createOscillator();
  oscA.type = "sine";
  oscA.frequency.value = base;
  oscB = c.createOscillator();
  oscB.type = "triangle";
  oscB.frequency.value = fifth;

  const filterB = c.createBiquadFilter();
  filterB.type = "lowpass";
  filterB.frequency.value = 900;

  lfo = c.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.06;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 0.012;
  lfo.connect(lfoGain);
  lfoGain.connect(padGain.gain);

  oscA.connect(pad);
  oscB.connect(filterB);
  filterB.connect(pad);
  oscA.start();
  oscB.start();
  lfo.start();

  pad.gain.cancelScheduledValues(c.currentTime);
  pad.gain.setValueAtTime(0.0001, c.currentTime);
  pad.gain.linearRampToValueAtTime(0.05, c.currentTime + 4);
  currentMood = mood;
}

export function stopAmbience() {
  if (!ctx || !padGain) return;
  const c = ctx;
  padGain.gain.cancelScheduledValues(c.currentTime);
  padGain.gain.setValueAtTime(padGain.gain.value, c.currentTime);
  padGain.gain.linearRampToValueAtTime(0.0001, c.currentTime + 1.2);
  const a = oscA;
  const b = oscB;
  const l = lfo;
  oscA = null;
  oscB = null;
  lfo = null;
  currentMood = null;
  window.setTimeout(() => {
    try {
      a?.stop();
      b?.stop();
      l?.stop();
    } catch {
      /* 已停止 */
    }
  }, 1400);
}

export function resumeAudio() {
  ensureContext();
}
