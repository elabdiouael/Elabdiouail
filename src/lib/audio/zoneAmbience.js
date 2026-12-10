import { AUDIO_CONFIG } from '@/config/audio.config';
import { getAudioBus, noiseBuffer } from './audioCore';

/**
 * Persistent room ambience: a low cinema hum (positioned on the screen the
 * seated visitor watches) and a positional courtyard layer (wind + sparse
 * birdsong) behind the lounge glazing. Gains follow the visitor's room.
 */
let layers = null;

function panner(ctx, [x, y, z], refDistance) {
  const p = ctx.createPanner();
  p.panningModel = 'HRTF';
  p.distanceModel = 'inverse';
  p.refDistance = refDistance;
  p.rolloffFactor = 1;
  p.positionX.value = x;
  p.positionY.value = y;
  p.positionZ.value = z;
  return p;
}

function chirp(ctx, out) {
  const now = ctx.currentTime;
  const notes = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < notes; i += 1) {
    const t = now + i * (0.09 + Math.random() * 0.05);
    const f = 2600 + Math.random() * 1800;
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(f * (1.2 + Math.random() * 0.4), t + 0.06);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(g).connect(out);
    osc.start(t);
    osc.stop(t + 0.1);
  }
}

function build(b) {
  const { ctx } = b;
  const cfg = AUDIO_CONFIG.ambience;

  const humPan = panner(ctx, [8, 1.6, 0.5], 3);
  const hum = ctx.createGain();
  hum.gain.value = 0;
  cfg.cinemaHum.freqs.forEach((f, i) => {
    const o = ctx.createOscillator();
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.value = 1 / (i + 1);
    o.connect(g).connect(hum);
    o.start();
  });
  hum.connect(humPan).connect(b.dry);

  const c = cfg.courtyard;
  const yardPan = panner(ctx, c.position, c.refDistance);
  const wind = ctx.createGain();
  wind.gain.value = 0;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer(ctx);
  src.loop = true;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = c.windCutoff;
  const gust = ctx.createOscillator();
  const gustDepth = ctx.createGain();
  gust.frequency.value = 0.09;
  gustDepth.gain.value = c.windCutoff * 0.45;
  gust.connect(gustDepth).connect(lp.frequency);
  src.connect(lp).connect(wind).connect(yardPan);
  const birds = ctx.createGain();
  birds.gain.value = 0;
  birds.connect(yardPan);
  yardPan.connect(b.dry);
  src.start();
  gust.start();

  const l = { ctx, hum, humPan, wind, birds, timer: 0 };
  const schedule = () => {
    const [lo, hi] = c.birdEvery;
    l.timer = setTimeout(() => {
      if (layers !== l) return;
      if (birds.gain.value > 0.001) chirp(ctx, birds);
      schedule();
    }, (lo + Math.random() * (hi - lo)) * 1000);
  };
  schedule();
  return l;
}

const set = (param, value, ctx, lambda) => param.setTargetAtTime(value, ctx.currentTime, 1 / lambda);

/**
 * Per-tick update: listener pose, room gains, reverb send, cinema focus.
 * state = { on, zone, seatContext, focus: [x,y,z] | null, position, forward, up }
 */
export function updateAmbience(state) {
  const b = getAudioBus();
  if (!b) return;
  if (!layers || layers.ctx !== b.ctx) layers = build(b);
  const { ctx } = b;
  const cfg = AUDIO_CONFIG.ambience;
  const L = ctx.listener;
  const [px, py, pz] = state.position;
  const [fx, fy, fz] = state.forward;
  if (L.positionX) {
    L.positionX.value = px;
    L.positionY.value = py;
    L.positionZ.value = pz;
    L.forwardX.value = fx;
    L.forwardY.value = fy;
    L.forwardZ.value = fz;
    L.upX.value = 0;
    L.upY.value = 1;
    L.upZ.value = 0;
  } else {
    L.setPosition(px, py, pz);
    L.setOrientation(fx, fy, fz, 0, 1, 0);
  }

  const on = state.on ? 1 : 0;
  const inCinema = cfg.cinemaHum.zones.includes(state.zone);
  const focus = state.seatContext === 'cinema' ? cfg.cinemaSeatFocus : 1;
  set(layers.hum.gain, on * (inCinema ? cfg.cinemaHum.gain * focus : 0), ctx, cfg.lambda);
  if (state.focus) {
    layers.humPan.positionX.value = state.focus[0];
    layers.humPan.positionY.value = state.focus[1];
    layers.humPan.positionZ.value = state.focus[2];
  }
  const c = cfg.courtyard;
  const yard = (c.zones[state.zone] || 0) * (state.seatContext === 'courtyard' ? c.seatedBoost : 1);
  set(layers.wind.gain, on * c.windGain * yard, ctx, cfg.lambda);
  set(layers.birds.gain, on * c.birdGain * yard, ctx, cfg.lambda);
  set(b.wet.gain, AUDIO_CONFIG.reverb.wet[state.zone] ?? AUDIO_CONFIG.reverb.wet.atrium, ctx, AUDIO_CONFIG.reverb.lambda);
}
