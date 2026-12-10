import { AUDIO_CONFIG } from '@/config/audio.config';
import { getAudioBus, noiseBuffer, oneShot } from './audioCore';

/** Leather cushion creak: a cluster of short resonant noise grains. */
export function playLeatherCreak(sitting = true) {
  const b = getAudioBus();
  if (!b) return;
  const { gain, seconds, grains, band } = AUDIO_CONFIG.foley.creak;
  const { ctx } = b;
  const out = oneShot(b, gain, 0.2, seconds);
  const start = ctx.currentTime;
  for (let i = 0; i < grains; i += 1) {
    const t = start + (i / grains) * seconds * (0.8 + Math.random() * 0.4);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 9;
    const from = band[0] + Math.random() * (band[1] - band[0]);
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(from * (sitting ? 0.75 : 1.3), t + 0.06);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.5 + Math.random() * 0.5, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    src.connect(f).connect(g).connect(out);
    src.start(t, Math.random());
    src.stop(t + 0.08);
  }
}

/** Delicate tactile click when an exhibit opens. */
export function playInspectClick() {
  const b = getAudioBus();
  if (!b) return;
  const { gain, freq, seconds } = AUDIO_CONFIG.foley.click;
  const { ctx } = b;
  const now = ctx.currentTime;
  const out = oneShot(b, gain, 0.3, seconds);
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.6, now + seconds);
  const g = ctx.createGain();
  g.gain.setValueAtTime(1, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + seconds);
  osc.connect(g).connect(out);
  osc.start(now);
  osc.stop(now + seconds + 0.01);
}
