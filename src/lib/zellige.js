import { ZELLIGE } from '@/config/zellige.config';

const TIP = 0.5;
/** Inner corners of the star: where two squares turned by 45° cross each other. */
const WAIST = 0.5 * Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);

const polar = (r, a) => [r * Math.cos(a), r * Math.sin(a)];

/** Eight-pointed star of one unit cell, centered on 0,0 (16 points, counter-clockwise). */
export function starPoints() {
  return Array.from({ length: 16 }, (_, i) => polar(i % 2 ? WAIST : TIP, (i * Math.PI) / 8));
}

/**
 * The cross that fills the gap between four stars, centered on 0,0. Each arm is the
 * outline of the four neighbouring stars seen from the middle of the cell.
 */
export function crossPoints() {
  const star = starPoints();
  // From the star at (-.5,-.5): its points from the +x tip to the +y tip face the gap.
  const corner = star.slice(0, 5).map(([x, y]) => [x - 0.5, y - 0.5]);
  const turn = ([x, y], q) => [[x, y], [-y, x], [-x, -y], [y, -x]][q];
  const points = [0, 1, 2, 3].flatMap((q) => corner.map((p) => turn(p, q)).reverse().slice(1));
  return points;
}

/** Deterministic 0..1 noise: every visitor sees the same wall. */
export function tileNoise(i, j, k = 0) {
  const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
  return v - Math.floor(v);
}

/**
 * Tiles of a mosaic of `cols` × `rows` cells around the origin, in units of one cell:
 * [{ type: 'star' | 'cross', x, y, color, shade }]. `rings` = star colour names from the
 * center outwards, repeated.
 */
export function mosaicTiles(cols, rows, rings = ZELLIGE.rings) {
  const tiles = [];
  for (let j = -rows; j <= rows; j += 1) {
    for (let i = -cols; i <= cols; i += 1) {
      const ring = Math.round(Math.hypot(i, j));
      tiles.push({ type: 'star', x: i, y: j, color: rings[ring % rings.length], shade: tileNoise(i, j) });
      tiles.push({ type: 'cross', x: i + 0.5, y: j + 0.5, color: 'ivory', shade: tileNoise(i, j, 1) });
    }
  }
  return tiles;
}
