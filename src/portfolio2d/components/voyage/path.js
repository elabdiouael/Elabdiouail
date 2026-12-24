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

const { clamp, lerp, smootherstep } = THREE.MathUtils;

/** The leg of the route at `m` (2.4 = between stops 2 and 3), and the distance covered on it: gentle at both ends, even in between. */
export function legAt(m, out) {
  const at = clamp(m, 0, LAST);
  out.from = Math.floor(at);
  const t = at - out.from;
  out.done = lerp(t, smootherstep(t, 0, 1), VOYAGE.camera.ease) * VOYAGE.leg;
  return out;
}
