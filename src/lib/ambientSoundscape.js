import { ATMOSPHERE } from '@/config/atmosphere.config';

/**
 * Ultra-calm gallery ambience synthesised with Web Audio (no audio files):
 * low-passed brown noise ("air handling / distant visitors") + a soft drone that
 * breathes slowly. Created lazily on the first user-initiated enable.
 */
let ctx = null;
let master = null;

function brownNoiseBuffer(context) {
  const length = context.sampleRate * 4;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i += 1) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 3.5;
  }
  return buffer;
}

function build() {
  const s = ATMOSPHERE.sound;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  ctx = new AudioCtx();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const noise = ctx.createBufferSource();
  noise.buffer = brownNoiseBuffer(ctx);
  noise.loop = true;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = s.noiseCutoff;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = s.noiseGain;
  noise.connect(lowpass).connect(noiseGain).connect(master);
  noise.start();

  const pad = ctx.createGain();
  pad.gain.value = s.padGain;
  const lfo = ctx.createOscillator();
  const lfoDepth = ctx.createGain();
  lfo.frequency.value = 1 / s.breathSeconds;
  lfoDepth.gain.value = s.padGain * 0.6;
  lfo.connect(lfoDepth).connect(pad.gain);
  lfo.start();
  s.padFrequencies.forEach((f, i) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = f;
    osc.detune.value = (i - 1.5) * 4;
    const g = ctx.createGain();
    g.gain.value = 1 / s.padFrequencies.length;
    osc.connect(g).connect(pad);
    osc.start();
  });
  pad.connect(master);
  return true;
}

/** Fades the soundscape in or out (must first be called from a user gesture). */
export function setAmbientSound(on) {
  if (typeof window === 'undefined') return;
  if (!ctx && (!on || !build())) return;
  const { masterGain, fadeSeconds } = ATMOSPHERE.sound;
  if (on && ctx.state === 'suspended') ctx.resume();
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(master.gain.value, now);
  master.gain.linearRampToValueAtTime(on ? masterGain : 0, now + fadeSeconds);
}

/** The shared AudioContext once sound has been enabled (null before). */
export function getSharedAudioContext() {
  return ctx;
}
