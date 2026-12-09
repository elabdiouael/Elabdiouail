import { ATMOSPHERE } from '@/config/atmosphere.config';
import { MUSEUM } from '@/config/museum.config';

const fract = (v) => v - Math.floor(v);
const rand = (i, s) => fract(Math.sin(i * 127.1 + s * 311.7) * 43758.5453);

/** Deterministic bamboo culms + leaf cards for every courtyard cluster. */
export function buildBambooLayout() {
  const c = MUSEUM.courtyard;
  const b = ATMOSPHERE.courtyard.bamboo;
  const culms = [];
  const cards = [];
  let n = 0;
  c.bamboo.forEach((cluster) => {
    for (let k = 0; k < cluster.count; k += 1, n += 1) {
      const a = rand(n, 1) * Math.PI * 2;
      const r = Math.sqrt(rand(n, 2)) * cluster.radius;
      const x = cluster.center[0] + Math.cos(a) * r;
      const z = cluster.center[1] + Math.sin(a) * r;
      const height = b.heights[0] + rand(n, 3) * (b.heights[1] - b.heights[0]);
      const tilt = [(rand(n, 4) - 0.5) * 0.08, (rand(n, 5) - 0.5) * 0.08];
      culms.push({ pos: [x, c.groundY, z], height, tilt });
      for (let j = 0; j < b.cardsPerCulm; j += 1) {
        const s = n * 10 + j;
        const y = c.groundY + height * (0.5 + 0.48 * (j / b.cardsPerCulm) + rand(s, 6) * 0.06);
        const yaw = rand(s, 7) * Math.PI * 2;
        const off = 0.18 + rand(s, 8) * 0.12;
        const size = b.cardSize[0] + rand(s, 9) * (b.cardSize[1] - b.cardSize[0]);
        cards.push({ pos: [x + Math.cos(yaw) * off + tilt[0] * height, y, z + Math.sin(yaw) * off + tilt[1] * height], yaw, size });
      }
    }
  });
  return { culms, cards };
}

/** Radial fern fronds (base at the fern center, arching outward). */
export function buildFernLayout() {
  const c = MUSEUM.courtyard;
  const f = ATMOSPHERE.courtyard.fern;
  return c.ferns.flatMap(([x, z], fi) =>
    Array.from({ length: f.fronds }, (_, i) => ({
      pos: [x, c.groundY, z],
      yaw: (i / f.fronds) * Math.PI * 2 + rand(fi, i) * 0.4,
      pitch: 0.75 + rand(fi * 7 + i, 3) * 0.35,
      scale: 0.75 + rand(fi * 5 + i, 4) * 0.4,
    }))
  );
}
