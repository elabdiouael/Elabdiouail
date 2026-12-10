import { AUDIO_CONFIG } from '@/config/audio.config';
import { getSharedAudioContext } from '@/lib/ambientSoundscape';

/**
 * Shared effect bus on the ambience AudioContext: a dry gain and a procedural
 * convolution reverb (gallery room tone). Lazily built once sound is on.
 */
let bus = null;
let noise = null;

export function noiseBuffer(ctx) {
  if (noise && noise.sampleRate === ctx.sampleRate) return noise;
  noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 1.5), ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i += 1) d[i] = Math.random() * 2 - 1;
  return noise;
}

function impulse(ctx) {
  const { seconds, decay } = AUDIO_CONFIG.reverb;
  const length = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let c = 0; c < 2; c += 1) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < length; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / length) ** decay;
  }
  return buf;
}

/** The running context and its bus ({ ctx, dry, send }), or null while muted. */
export function getAudioBus() {
  const ctx = getSharedAudioContext();
  if (!ctx || ctx.state !== 'running') return null;
  if (!bus || bus.ctx !== ctx) {
    const dry = ctx.createGain();
    const send = ctx.createGain();
    const wet = ctx.createGain();
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse(ctx);
    wet.gain.value = AUDIO_CONFIG.reverb.wet.atrium;
    dry.connect(ctx.destination);
    send.connect(convolver).connect(wet).connect(ctx.destination);
    bus = { ctx, dry, send, wet };
  }
  return bus;
}

/** A one-shot output: dry + reverb send, disconnected after `seconds`. */
export function oneShot(b, gain, sendLevel, seconds) {
  const out = b.ctx.createGain();
  out.gain.value = gain;
  out.connect(b.dry);
  const s = b.ctx.createGain();
  s.gain.value = sendLevel;
  out.connect(s).connect(b.send);
  setTimeout(() => {
    out.disconnect();
    s.disconnect();
  }, (seconds + 0.2) * 1000);
  return out;
}
