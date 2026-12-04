'use client';
/* Kleine geluidsengine op basis van Web Audio: tonen, drums en een melodiespeler. */

let ctx: AudioContext | null = null;
let master: GainNode;
let noiseBuf: AudioBuffer;

export function ac(): AudioContext {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    master = ctx.createGain();
    master.gain.value = 0.7;
    master.connect(comp).connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function env(g: GainNode, t: number, peak: number, len: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
}

export function tone(freq: number, t?: number, len = 0.55, out?: AudioNode) {
  const c = ac();
  const at = t ?? c.currentTime;
  const g = c.createGain();
  const o1 = c.createOscillator();
  const o2 = c.createOscillator();
  const g2 = c.createGain();
  o1.type = 'triangle';
  o1.frequency.value = freq;
  o2.type = 'sine';
  o2.frequency.value = freq * 2;
  g2.gain.value = 0.25;
  o1.connect(g);
  o2.connect(g2).connect(g);
  g.connect(out ?? master);
  env(g, at, 0.45, len);
  o1.start(at);
  o2.start(at);
  o1.stop(at + len + 0.05);
  o2.stop(at + len + 0.05);
}

function noise(t: number, len: number, type: BiquadFilterType, freq: number, peak: number) {
  const c = ac();
  const s = c.createBufferSource();
  const f = c.createBiquadFilter();
  const g = c.createGain();
  s.buffer = noiseBuf;
  f.type = type;
  f.frequency.value = freq;
  s.connect(f).connect(g).connect(master);
  env(g, t, peak, len);
  s.start(t);
  s.stop(t + len + 0.05);
}

export type Drum = 'bas' | 'snare' | 'hihat' | 'klap';
export const DRUMS: Record<Drum, (t: number) => void> = {
  bas(t) {
    const c = ac();
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.14);
    o.connect(g).connect(master);
    env(g, t, 1, 0.38);
    o.start(t);
    o.stop(t + 0.45);
  },
  snare(t) {
    noise(t, 0.18, 'highpass', 1400, 0.55);
    const c = ac();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'triangle';
    o.frequency.value = 190;
    o.connect(g).connect(master);
    env(g, t, 0.35, 0.1);
    o.start(t);
    o.stop(t + 0.15);
  },
  hihat(t) {
    noise(t, 0.05, 'highpass', 7500, 0.3);
  },
  klap(t) {
    [0, 0.012, 0.025].forEach((d) => noise(t + d, 0.02, 'bandpass', 1500, 0.7));
    noise(t + 0.035, 0.14, 'bandpass', 1500, 0.45);
  },
};

/* ---- melodiespeler: er speelt altijd maar één melodie tegelijk ---- */
import { NOTES, parseMelody } from './notes';

type Playing = { id: string; bus: GainNode; timers: number[]; done: () => void };
let current: Playing | null = null;
const listeners = new Set<(id: string | null) => void>();

export function onPlayingChange(fn: (id: string | null) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
const emit = () => listeners.forEach((l) => l(current?.id ?? null));

export function stopMelody() {
  if (!current || !ctx) return;
  current.timers.forEach(clearTimeout);
  current.bus.gain.setTargetAtTime(0, ctx.currentTime, 0.02);
  const b = current.bus;
  setTimeout(() => b.disconnect(), 300);
  current.done();
  current = null;
  emit();
}

export function playMelody(
  id: string,
  song: { melodie: string; tempo: number },
  onNote: (n: string, k: number) => void,
  done: () => void = () => {},
) {
  stopMelody();
  const c = ac();
  const bus = c.createGain();
  bus.connect(master);
  const beat = 60 / (song.tempo || 100);
  const timers: number[] = [];
  let t = c.currentTime + 0.15;
  const t0 = t;
  let k = 0;
  parseMelody(song.melodie)
    .flat()
    .forEach((x) => {
      const dur = x.beats * beat;
      const at = t;
      const idx = k++;
      if (x.n !== '_' && NOTES[x.n]) tone(NOTES[x.n].f, at, Math.min(dur * 0.95, 1.2), bus);
      timers.push(window.setTimeout(() => onNote(x.n, idx), (at - t0 + 0.15) * 1000));
      t += dur;
    });
  timers.push(window.setTimeout(stopMelody, (t - t0 + 0.4) * 1000));
  current = { id, bus, timers, done };
  emit();
}

export const playingId = () => current?.id ?? null;
