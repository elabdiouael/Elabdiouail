import * as THREE from 'three';
import { CROSSING } from '@/config/crossing.config';
import { VOYAGE } from '@/config/voyage.config';
import { STOPS } from '@/portfolio2d/components/voyage/path';

const { first, portal, frames, gates } = CROSSING;
const { smootherstep, clamp } = THREE.MathUtils;

/** 0..1 between the first frame and the last, `d` = distance from the stop. */
export const alongRow = (d) => clamp((d - first) / (portal - first), 0, 1);

/** Where frame `i` stands: distance from the stop. */
export const frameAt = (i) => first + ((portal - first) * i) / (frames - 1);

/**
 * How far aside the way is, `d` after stop `from`: it leans away from the world it leaves so that you
 * pass beside it, never through it, then follows the bend of the row.
 */
export function laneAt(from, d, upright, out) {
  const gate = gates[from];
  out.set(0, 0);
  if (!gate) return out;
  const { bodies: [body] } = STOPS[from];
  const [x, y, z, r] = upright ? body.portrait : body.place;
  const off = Math.hypot(x, y);
  const need = Math.max(0, r * VOYAGE.clearance - off);
  if (need) {
    const pass = -z;
    const swing = d < pass ? smootherstep(d / pass, 0, 1) : 1 - smootherstep((d - pass) / (portal - pass), 0, 1);
    out.set(-x, -y).multiplyScalar((need * swing) / (off || 1));
  }
  const bend = (1 - Math.cos(alongRow(d) * Math.PI * 2)) / 2;
  out.x += gate.bend[0] * bend * (upright ? 0.6 : 1);
  out.y += gate.bend[1] * bend;
  return out;
}

/** The turn of the row at `d`: it winds up to the last frame, then comes back level in the new world. */
export function twistAt(from, d) {
  const turn = gates[from]?.twist ?? 0;
  if (!turn) return 0;
  return d <= portal ? turn * alongRow(d) : turn * (1 - smootherstep((d - portal) / (VOYAGE.leg - portal), 0, 1));
}
