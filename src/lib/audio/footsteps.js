import { AUDIO_CONFIG } from '@/config/audio.config';
import { FURNITURE } from '@/config/furniture.config';
import { getAudioBus, noiseBuffer, oneShot } from './audioCore';

const inRect = (x, z, [x0, x1, z0, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1;

/** Floor surface under a point: rugs, wood decking, else honed limestone. */
export function surfaceAt(x, z) {
  for (const r of FURNITURE.rugs) {
    const [cx, cz] = r.center;
    if (Math.abs(x - cx) <= r.size[0] / 2 && Math.abs(z - cz) <= r.size[1] / 2) return r.key === 'cinema' ? 'cinema_rug' : 'rug';
  }
  if (AUDIO_CONFIG.footsteps.woodAreas.some((a) => inRect(x, z, a))) return 'wood_deck';
  return 'limestone_tile';
}

/**
 * One synthesized foot strike: a low heel thump (sine drop) + a filtered
 * noise contact burst tuned per surface, with a surface-dependent reverb send.
 */
export function playFootstep(surface, intensity = 1) {
  const b = getAudioBus();
  if (!b) return;
  const cfg = AUDIO_CONFIG.footsteps;
  const s = cfg.surfaces[surface] || cfg.surfaces.limestone_tile;
  const { ctx } = b;
  const now = ctx.currentTime;
  const jitter = 0.9 + Math.random() * 0.2;
  const level = cfg.gain * Math.min(cfg.sprintBoost, intensity) * jitter;
  const out = oneShot(b, level, s.send, s.decay * 3);

  const heel = ctx.createOscillator();
  heel.frequency.setValueAtTime(s.heel * jitter, now);
  heel.frequency.exponentialRampToValueAtTime(s.heel * 0.5, now + s.decay);
  const hg = ctx.createGain();
  hg.gain.setValueAtTime(s.body, now);
  hg.gain.exponentialRampToValueAtTime(0.001, now + s.decay * 1.4);
  heel.connect(hg).connect(out);

  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx);
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = s.click * jitter;
  band.Q.value = s.clickQ;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(s.clickGain, now);
  ng.gain.exponentialRampToValueAtTime(0.001, now + s.decay);
  src.connect(band).connect(ng).connect(out);

  const offset = Math.random();
  heel.start(now);
  src.start(now, offset);
  heel.stop(now + s.decay * 2);
  src.stop(now + s.decay * 2);
}
