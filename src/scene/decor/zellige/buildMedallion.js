import * as THREE from 'three';
import { ZELLIGE } from '@/config/zellige.config';
import { crossPoints, mosaicTiles, starPoints } from '@/lib/zellige';
import { clipToCircle, TileGeometryBuilder } from './TileGeometryBuilder';

/** `aStar.x` of the parts no wave may lift. */
const STILL = -2;

const circle = (radius, sides) => Array.from({ length: sides }, (_, i) => {
  const a = (i / sides) * Math.PI * 2;
  return [Math.cos(a) * radius, Math.sin(a) * radius];
});

/** Star tiles nearest to `count` even steps around the journey ring: Map "x,y" → index. */
function journeyStars(stars, count, ring) {
  const taken = new Map();
  for (let i = 0; i < count; i += 1) {
    // Starts straight ahead of the arriving visitor (-z) and goes clockwise.
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    const target = [Math.cos(a) * ring, Math.sin(a) * ring];
    const free = stars.filter((t) => !taken.has(`${t.x},${t.y}`));
    const best = free.reduce((m, t) => (Math.hypot(t.x - target[0], t.y - target[1]) < Math.hypot(m.x - target[0], m.y - target[1]) ? t : m));
    taken.set(`${best.x},${best.y}`, i);
  }
  return taken;
}

/** The floor medallion in world space: grout bed, brass rim, tiles cut to the circle. One draw. */
export function buildMedallion(stops) {
  const { center, radius, cell, bed, height, rim, rimSegments, colors, rings, shadeSpread, journeyRing } = ZELLIGE.floor;
  const palette = Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, new THREE.Color(v)]));
  const shapes = { star: starPoints(), cross: crossPoints() };
  const inner = radius - rim;
  const reach = Math.ceil(inner / cell) + 1;
  const tiles = mosaicTiles(reach, reach, rings);
  const journey = journeyStars(tiles.filter((t) => t.type === 'star'), stops, journeyRing);

  const builder = new TileGeometryBuilder();
  builder.add(circle(inner, rimSegments), { at: center, y1: bed, color: palette.grout, star: STILL });
  builder.add(circle(radius, rimSegments), { at: center, y1: height, foot: 0, holes: [circle(inner, rimSegments)], color: palette.brass, metal: 1, star: STILL });

  tiles.forEach((t) => {
    const [cx, cz] = [t.x * cell, t.y * cell];
    const outline = shapes[t.type].map(([x, z]) => [cx + x * cell * ZELLIGE.fill, cz + z * cell * ZELLIGE.fill]);
    const cut = clipToCircle(outline, inner - cell * (1 - ZELLIGE.fill), rimSegments);
    const star = t.type === 'star' ? journey.get(`${t.x},${t.y}`) : undefined;
    const color = palette[star === undefined ? t.color : 'unglazed'].clone().multiplyScalar(1 + (t.shade - 0.5) * shadeSpread);
    builder.add(cut.map(([x, z]) => [x - cx, z - cz]), { at: [center[0] + cx, center[1] + cz], y1: height, color, star, metal: t.color === 'brass' && star === undefined ? 1 : 0 });
  });
  return builder.build();
}
