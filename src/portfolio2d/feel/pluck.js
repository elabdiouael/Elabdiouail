import { FEEL } from '@/config/feel.config';
import { getAudioBus, oneShot } from '@/lib/audio/audioCore';

const { root, gain, seconds, send, damping, chord } = FEEL.music;
const strings = new Map();

/** A plucked string: a burst of noise going round a loop as long as one wave, a little softer each time. */
function stringBuffer(ctx, note) {
  const known = strings.get(note);
  if (known?.sampleRate === ctx.sampleRate) return known;
  const loop = Math.round(ctx.sampleRate / (root * 2 ** (note / 12)));
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const d = buffer.getChannelData(0);
  let soft = 0;
  for (let i = 0; i < loop; i += 1) {
    soft += ((Math.random() * 2 - 1) - soft) * 0.45; // a feather plectrum, not a steel one
    d[i] = soft;
  }
  for (let i = loop; i < d.length; i += 1) d[i] = (d[i - loop] + d[i - loop + (i > loop ? -1 : 0)]) * 0.5 * damping;
  strings.set(note, buffer);
  return buffer;
}

/** Plucks one string, `note` half steps above the root; nothing while the sound is off. */
export function pluck(note, level = 1, delay = 0) {
  const bus = getAudioBus();
  if (!bus) return;
  const source = bus.ctx.createBufferSource();
  source.buffer = stringBuffer(bus.ctx, note);
  source.connect(oneShot(bus, gain * level, send, seconds + delay));
  source.start(bus.ctx.currentTime + delay);
}

/** Strums the chord of a door that opens. */
export const strum = () => chord.forEach((note, i) => pluck(note, 0.7, i * 0.055));
