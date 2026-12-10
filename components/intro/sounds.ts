/*
 * Intro sound effects, synthesised with the Web Audio API (no audio files).
 * Browsers only allow sound after a user gesture, so the context is created
 * or resumed from a click / key press (see `unlock`).
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(ctx.destination);
    // One second of pink-ish noise, reused by every noisy sound.
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.2;
    }
  }
  return ctx;
}

/** Call from a user gesture. Resolves true when sound can play. */
export async function unlock(): Promise<boolean> {
  const c = getCtx();
  if (!c) return false;
  if (c.state !== "running") {
    try {
      await c.resume();
    } catch {
      return false;
    }
  }
  return c.state === "running";
}

export function isRunning() {
  return ctx?.state === "running";
}

export function setMuted(muted: boolean) {
  if (!ctx || !master) return;
  master.gain.setTargetAtTime(muted ? 0 : 0.55, ctx.currentTime, 0.05);
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function noise(opts: {
  at?: number;
  dur: number;
  type: BiquadFilterType;
  freq: number;
  freqEnd?: number;
  q?: number;
  gain: number;
  attack?: number;
}) {
  const c = ctx!;
  const t0 = c.currentTime + (opts.at ?? 0);
  const src = c.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = true;
  const filter = c.createBiquadFilter();
  filter.type = opts.type;
  filter.Q.value = opts.q ?? 1;
  filter.frequency.setValueAtTime(opts.freq, t0);
  if (opts.freqEnd) filter.frequency.exponentialRampToValueAtTime(opts.freqEnd, t0 + opts.dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(opts.gain, t0 + (opts.attack ?? 0.01));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.dur);
  src.connect(filter).connect(g).connect(master!);
  src.start(t0, Math.random() * 0.5);
  src.stop(t0 + opts.dur + 0.05);
}

function tone(opts: {
  at?: number;
  freq: number;
  freqEnd?: number;
  dur: number;
  gain: number;
  type?: OscillatorType;
  attack?: number;
}) {
  const c = ctx!;
  const t0 = c.currentTime + (opts.at ?? 0);
  const osc = c.createOscillator();
  osc.type = opts.type ?? "sine";
  osc.frequency.setValueAtTime(opts.freq, t0);
  if (opts.freqEnd) osc.frequency.exponentialRampToValueAtTime(opts.freqEnd, t0 + opts.dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(opts.gain, t0 + (opts.attack ?? 0.005));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.dur);
  osc.connect(g).connect(master!);
  osc.start(t0);
  osc.stop(t0 + opts.dur + 0.05);
}

const ready = () => isRunning() && master && noiseBuffer;

/* ------------------------------------------------------------------ */
/* Sound effects                                                       */
/* ------------------------------------------------------------------ */

export const sfx = {
  /** Fingers scratching the soil open. */
  dig() {
    if (!ready()) return;
    noise({ dur: 0.18, type: "bandpass", freq: 1800, q: 0.8, gain: 0.35 });
    noise({ at: 0.16, dur: 0.16, type: "bandpass", freq: 1400, q: 0.8, gain: 0.25 });
  },
  /** The seed leaves the fingers. */
  seedRelease() {
    if (!ready()) return;
    tone({ freq: 2400, freqEnd: 1800, dur: 0.05, gain: 0.08, type: "triangle" });
  },
  /** Seed lands in the furrow (small bounce). */
  seedLand() {
    if (!ready()) return;
    tone({ freq: 220, freqEnd: 90, dur: 0.12, gain: 0.45 });
    noise({ dur: 0.08, type: "lowpass", freq: 900, gain: 0.25 });
    tone({ at: 0.12, freq: 260, freqEnd: 120, dur: 0.07, gain: 0.18 });
  },
  /** Soil pushed back over the seed. */
  cover() {
    if (!ready()) return;
    noise({ dur: 0.4, type: "bandpass", freq: 900, freqEnd: 500, q: 0.6, gain: 0.3, attack: 0.08 });
  },
  /** Watering can picked up: a little metal clink. */
  clink() {
    if (!ready()) return;
    tone({ freq: 1900, dur: 0.35, gain: 0.08, type: "sine" });
    tone({ freq: 2870, dur: 0.25, gain: 0.05, type: "sine" });
  },
  /** Water pouring through the rose, with drops hitting the soil. */
  pour(seconds: number) {
    if (!ready()) return;
    noise({ dur: seconds, type: "bandpass", freq: 3200, freqEnd: 2600, q: 0.7, gain: 0.22, attack: 0.25 });
    noise({ dur: seconds, type: "lowpass", freq: 700, gain: 0.12, attack: 0.3 });
    const drops = Math.round(seconds * 9);
    for (let i = 0; i < drops; i++) {
      const at = 0.15 + Math.random() * (seconds - 0.2);
      const f = 900 + Math.random() * 900;
      tone({ at, freq: f, freqEnd: f * 1.6, dur: 0.05, gain: 0.05 + Math.random() * 0.04 });
    }
  },
  /** First shoot breaks the soil. */
  sprout() {
    if (!ready()) return;
    noise({ dur: 0.12, type: "bandpass", freq: 1200, q: 1, gain: 0.18 });
    tone({ at: 0.05, freq: 330, freqEnd: 660, dur: 0.25, gain: 0.14, type: "triangle" });
  },
  /** A leaf unfolds: soft rising marimba-like note. */
  leaf(index: number) {
    if (!ready()) return;
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const f = scale[index % scale.length];
    tone({ freq: f, dur: 0.5, gain: 0.12, type: "sine" });
    tone({ freq: f * 4, dur: 0.12, gain: 0.025, type: "sine" });
  },
  /** A vegetable ripens on the plant. */
  ripen(index: number) {
    if (!ready()) return;
    tone({ freq: 700 + index * 90, freqEnd: 1100 + index * 90, dur: 0.09, gain: 0.07, type: "triangle" });
  },
  /** Picked: a quick swish of leaves. */
  pick() {
    if (!ready()) return;
    noise({ dur: 0.22, type: "highpass", freq: 2500, freqEnd: 5000, gain: 0.12, attack: 0.04 });
  },
  /** Lands in the woven basket. */
  basket() {
    if (!ready()) return;
    tone({ freq: 180, freqEnd: 110, dur: 0.14, gain: 0.4 });
    noise({ dur: 0.1, type: "bandpass", freq: 1500, q: 1.5, gain: 0.18 });
  },
  /** Gentle chord once the harvest is in. */
  finale() {
    if (!ready()) return;
    [392, 493.88, 587.33, 783.99].forEach((f, i) =>
      tone({ at: i * 0.07, freq: f, dur: 1.6, gain: 0.07, type: "sine", attack: 0.03 }),
    );
  },
  /** Leaves rustling as the curtain sweeps up. */
  rustle() {
    if (!ready()) return;
    noise({ dur: 1.1, type: "bandpass", freq: 1800, freqEnd: 5200, q: 0.5, gain: 0.3, attack: 0.25 });
    noise({ at: 0.2, dur: 0.8, type: "highpass", freq: 4000, gain: 0.12, attack: 0.2 });
  },
};

/** Timeline cues, in scene seconds (the 10-unit story timeline). */
export const CUES: { at: number; play: () => void }[] = [
  { at: 0.75, play: sfx.dig },
  { at: 1.22, play: sfx.seedRelease },
  { at: 1.5, play: sfx.seedLand },
  { at: 1.78, play: sfx.cover },
  { at: 2.75, play: sfx.clink },
  { at: 3.25, play: () => sfx.pour(1.1) },
  { at: 5.15, play: sfx.sprout },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: 5.75 + i * 0.2, play: () => sfx.leaf(i) })),
  ...[0, 1, 2, 3, 4].map((i) => ({ at: 7.5 + i * 0.1, play: () => sfx.ripen(i) })),
  ...[8.3, 8.55, 8.8, 9.05, 9.3].flatMap((l) => [
    { at: l, play: sfx.pick },
    { at: l + 0.55, play: sfx.basket },
  ]),
  { at: 10.0, play: sfx.finale },
];
