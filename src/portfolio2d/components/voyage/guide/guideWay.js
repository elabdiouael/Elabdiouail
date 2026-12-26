import * as THREE from 'three';
import { CROSSING } from '@/config/crossing.config';
import { VOYAGE } from '@/config/voyage.config';
import { crossing } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { laneAt, twistAt } from '@/portfolio2d/components/voyage/crossing/lane';

const { guide: G, carpet, portal, walk } = CROSSING;
const { smoothstep } = THREE.MathUtils;
const aside = new THREE.Vector2();
const down = new THREE.Vector2();
const ZERO = new THREE.Vector2();

/** Does Zelli fly this way instead of walking it? */
export const flies = (from) => carpet.gates.includes(from);

/**
 * Where Zelli should be: waiting by the first frames until you come, then a few steps ahead of you all
 * along the row, and off to the new world once through. Returns how large it shows, 0..1.
 */
export function guideGoal(out) {
  const { from, done, open, upright } = crossing;
  const leaving = smoothstep(done, portal - 2, VOYAGE.leg - 4);
  const d = Math.max(G.waits, done + G.ahead) + leaving * leaving * G.leaves;
  laneAt(from, d, upright, aside);
  const hop = flies(from) ? 0 : Math.abs(Math.sin((d / walk.stride) * Math.PI)) * G.hop;
  down.set(0, -G.low + hop + leaving * 5).rotateAround(ZERO, twistAt(from, Math.min(d, portal)));
  out.set(aside.x + down.x, aside.y + down.y, -from * VOYAGE.leg - d);
  return smoothstep(open, 0.12, 0.4) * (1 - smoothstep(leaving, 0.55, 1));
}
