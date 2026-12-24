/** One short bird call, into `out`. */
export function chirp(ctx, out) {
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

/** Running water out of the noise source: a band that wavers quickly, like bubbles. */
export function trickle(ctx, source, { band, bubbles }) {
  const high = ctx.createBiquadFilter();
  const low = ctx.createBiquadFilter();
  const waver = ctx.createOscillator();
  const depth = ctx.createGain();
  const out = ctx.createGain();
  high.type = 'highpass';
  low.type = 'lowpass';
  [high.frequency.value, low.frequency.value] = band;
  waver.frequency.value = bubbles;
  depth.gain.value = band[0] * 0.5;
  out.gain.value = 0;
  waver.connect(depth).connect(high.frequency);
  source.connect(high).connect(low).connect(out);
  waver.start();
  return out;
}
