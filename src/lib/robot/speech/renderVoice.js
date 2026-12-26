import { ROBOT } from '@/config/robot.config';
import { voiceTracks } from './voiceTracks';

const { frameMs, metal, ring, bright } = ROBOT.voice;
const UPPER = [[3700, 260], [4700, 340]];
const WIDTHS = [78, 105, 160];
const TAU = Math.PI * 2;

/** A resonance of the mouth (two-pole filter); `tune` before `run`. */
function resonator(rate) {
  let a = 0; let b = 0; let c = 0; let y1 = 0; let y2 = 0;
  return {
    tune(hz, width) {
      const r = Math.exp((-Math.PI * width) / rate);
      c = -r * r;
      b = 2 * r * Math.cos((TAU * Math.min(hz, rate * 0.46)) / rate);
      a = 1 - b - c;
    },
    run(x) {
      const y = a * x + b * y1 + c * y2;
      y2 = y1;
      y1 = y;
      return y;
    },
  };
}

/** Same noise every time, so a line always sounds the same. */
function noiseMaker() {
  let seed = 22222;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647) * 2 - 1;
  };
}

/** The robot's body: a short metallic echo inside the shell and a ring modulator. */
function throughTheShell(wave, rate) {
  const delay = Math.round((rate * metal.ms) / 1000);
  let peak = 1e-4;
  for (let i = 0; i < wave.length; i += 1) {
    if (i >= delay) wave[i] += wave[i - delay] * metal.echo;
    peak = Math.max(peak, Math.abs(wave[i]));
  }
  for (let i = 0; i < wave.length; i += 1) wave[i] = (wave[i] / peak) * (1 - ring.mix + ring.mix * Math.sin((TAU * ring.hz * i) / rate));
  return wave;
}

/** Sounds (see toSounds) → samples between -1 and 1. A buzz and some noise, shaped by a moving mouth. */
export function renderVoice(sounds, rate) {
  const frames = voiceTracks(sounds);
  const size = Math.round((rate * frameMs) / 1000);
  const wave = new Float32Array(frames.length * size);
  const mouth = [...WIDTHS, ...UPPER].map(() => resonator(rate));
  UPPER.forEach(([hz, width], i) => mouth[WIDTHS.length + i].tune(hz, width));
  const teeth = resonator(rate);
  const noise = noiseMaker();
  let phase = 0;
  let before = 0;
  let dull = 0;
  let now = frames[0];
  frames.forEach((next, k) => {
    next.f.forEach((hz, i) => mouth[i].tune(hz, WIDTHS[i] * (next.nose ? 1.9 : 1)));
    teeth.tune(next.at, next.wide);
    for (let i = 0; i < size; i += 1) {
      const t = i / size;
      const level = (key) => now[key] + (next[key] - now[key]) * t;
      phase = (phase + next.pitch / rate) % 1;
      // Air pushed by the vocal cords: opens slowly, shuts at once (that edge is the buzz).
      const flow = phase < 0.62 ? (phase / 0.62) ** 2 * (1 - phase / 0.62) * 6.75 : 0;
      const buzz = flow - before;
      before = flow;
      const air = noise();
      let x = buzz * 5 * level('voice') + air * 0.09 * level('breath');
      for (const band of mouth) x = band.run(x);
      const voiced = x - dull * bright; // lifts the upper tones, where the consonants live
      dull = x;
      wave[k * size + i] = voiced + teeth.run(air) * level('hiss') * 0.55;
    }
    now = next;
  });
  return throughTheShell(wave, rate);
}
