import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';

/** The worlds in the order of the chapters. */
export const STOPS = PORTFOLIO2D_CONFIG.sections.map((s) => VOYAGE.worlds[s.id]);
export const LAST = STOPS.length - 1;

/** Where a body is, for wide or upright screens: [x, y, z, radius] in the room. */
export function bodyPlace(body, stop, upright) {
  const [x, y, z, r] = upright ? body.portrait : body.place;
  return [x, y, z - stop * VOYAGE.leg, r];
}

const { clamp, smootherstep } = THREE.MathUtils;
const away = new THREE.Vector2();

/**
 * Where the ship is at `m` (2.4 = between stops 2 and 3). It speeds up and slows down smoothly,
 * and leans away from the world it leaves so that it flies past it, never through it.
 */
export function shipAt(m, upright, out) {
  const from = Math.floor(clamp(m, 0, LAST));
  const t = clamp(m, 0, LAST) - from;
  const e = smootherstep(t, 0, 1);
  out.set(0, 0, -(from + e) * VOYAGE.leg);
  if (t === 0) return out;
  const [x, y, z, r] = upright ? STOPS[from].bodies[0].portrait : STOPS[from].bodies[0].place;
  const off = Math.hypot(x, y);
  const need = Math.max(0, r * VOYAGE.clearance - off);
  away.set(-x, -y).divideScalar(off || 1);
  // Widest just as it passes the middle of the world.
  const pass = -z / VOYAGE.leg;
  const swing = e < pass ? smootherstep(e / pass, 0, 1) : 1 - smootherstep((e - pass) / (1 - pass), 0, 1);
  out.x += away.x * need * swing;
  out.y += away.y * need * swing;
  return out;
}
