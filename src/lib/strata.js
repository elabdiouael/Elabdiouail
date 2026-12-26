import { STRATA } from '@/config/strata.config';

const { points, swing } = STRATA;
const f = (n) => (n * 1000).toFixed(1);

/** Height of boundary `i` at `x` (0..1), as an offset from its middle: a few slow waves, the same for everyone. */
const wave = (i, x) => swing * (Math.sin(x * 5.1 + i * 2.4) + 0.6 * Math.sin(x * 11.7 + i * 4.1) + 0.3 * Math.sin(x * 23 + i * 1.7));

/**
 * Layers of earth as SVG paths on a 1000 × 1000 board, from the bottom up: [{ body, seam, color, line, top }].
 * `top` = how high the layer reaches (0..1). Each body also lies under its own neighbours, so no gap can show.
 */
export function strataPaths(layers, fillTo = 1) {
  const total = layers.reduce((sum, [h]) => sum + h, 0);
  let at = 0;
  return layers.map(([height, color, line], i) => {
    const from = at;
    at += (height / total) * fillTo;
    const edge = Array.from({ length: points + 1 }, (_, p) => {
      const x = p / points;
      return `${f(x)} ${f(1 - at - wave(i, x))}`;
    }).join('L');
    const foot = f(1 - from + swing * 3);
    return { body: `M0 ${foot}L${edge}L1000 ${foot}Z`, seam: `M${edge}`, color, line, top: at };
  });
}
