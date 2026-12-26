import { ROBOT } from '@/config/robot.config';
import { SOUNDS } from './sounds';

const { frameMs, glideMs, throat, notes, pace, endFall } = ROBOT.voice;
const NEUTRAL = [500, 1450, 2480];
const steps = (ms) => Math.max(1, Math.round((ms * pace) / frameMs));

/** The mouth shape a sound without one of its own takes: that of the vowel right after it, or before. */
function shapeNear(list, i) {
  for (const k of [i + 1, i - 1, i + 2, i - 2]) if (SOUNDS[list[k]]?.f) return SOUNDS[list[k]].f;
  return NEUTRAL;
}

/** One sound as frames of { f, voice, breath, hiss, at, wide, pitch, … }. */
function framesOf(code, i, list, pitch) {
  const s = SOUNDS[code];
  const n = steps(s.ms);
  const base = { f: (s.f ?? shapeNear(list, i)).map((hz) => hz * throat), voice: s.voice, breath: s.breath ?? 0, hiss: s.hiss ?? 0, at: s.at ?? 3000, wide: s.wide ?? 2000, nose: Boolean(s.nose), pitch };
  return Array.from({ length: n }, (_, k) => {
    if (s.stop) {
      const open = k >= n * 0.62; // shut, then the burst
      return { ...base, voice: open ? s.voice * 1.4 : s.voice * 0.55, hiss: open ? s.hiss * (1 - (k - n * 0.62) / (n * 0.38)) : 0, sudden: true };
    }
    if (s.trill) return { ...base, voice: s.voice * (Math.floor((k * frameMs) / 19) % 2 ? 0.3 : 1), sudden: true };
    if (s.creak) return { ...base, pitch: pitch * (k % 4 < 2 ? 0.82 : 1) };
    return base;
  });
}

/** Moves every control smoothly from one sound to the next, as a real mouth has to. */
function glide(frames) {
  const reach = steps(glideMs);
  return frames.map((frame, i) => {
    const near = frames.slice(Math.max(0, i - reach), i + reach + 1);
    const mean = (pick) => near.reduce((sum, other) => sum + pick(other), 0) / near.length;
    const soft = frames.slice(Math.max(0, i - 1), i + 2);
    const level = (key) => (frame.sudden ? frame[key] : soft.reduce((sum, other) => sum + other[key], 0) / soft.length);
    return { ...frame, f: frame.f.map((_, band) => mean((other) => other.f[band])), voice: level('voice'), breath: level('breath'), hiss: level('hiss') };
  });
}

/**
 * What the voice box does over time, one entry per `frameMs`. Zelli does not slide between tones as
 * people do: every syllable jumps to a note of its own, and the last one of a sentence steps down.
 */
export function voiceTracks(sounds) {
  const list = [...sounds].filter((code) => SOUNDS[code]);
  let syllable = 0;
  const frames = list.flatMap((code, i) => {
    if (SOUNDS[code].vowel) syllable += 1;
    const last = !list.slice(i + 1).some((next, k, rest) => SOUNDS[next].vowel && !rest.slice(0, k).includes('.'));
    const note = notes[(syllable * 5 + (syllable >> 2)) % notes.length] * (last ? endFall : 1);
    return framesOf(code, i, list, note);
  });
  return glide(frames);
}
