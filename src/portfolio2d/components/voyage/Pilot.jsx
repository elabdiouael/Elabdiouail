'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CROSSING } from '@/config/crossing.config';
import { FEEL } from '@/config/feel.config';
import { VOYAGE } from '@/config/voyage.config';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { legAt } from '@/portfolio2d/components/voyage/path';
import { shipSpeed } from '@/portfolio2d/components/voyage/shipSpeed';
import { crossing } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { alongRow, laneAt, twistAt } from '@/portfolio2d/components/voyage/crossing/lane';

const { camera: C, drift } = VOYAGE;
const { walk } = CROSSING;
const { tilt: T, spin: S } = FEEL;
const { clamp, damp, smoothstep } = THREE.MathUtils;
const place = new THREE.Vector3();
const aside = new THREE.Vector2();
const next = new THREE.Vector2();
const leg = { from: 0, done: 0 };

/** Notes how far the crossing is, for everything that stands on the way. */
function trackCrossing(m, upright, still, dt) {
  legAt(m, leg);
  const { gather, hint, hintDamp, portal } = CROSSING;
  crossing.from = leg.from;
  crossing.done = leg.done;
  crossing.upright = upright;
  crossing.through = leg.done >= portal;
  crossing.hint = damp(crossing.hint, still ? 0 : stageState.hint * hint, hintDamp, dt);
  crossing.open = Math.max(smoothstep(leg.done / VOYAGE.leg, 0, gather), crossing.hint);
  stageState.world = leg.from + (crossing.through ? 1 : 0);
}

/** Where the ship drifts to while a chapter is read; it is back on the way by the first frame. */
function driftWhileReading(upright) {
  const [x, y, z] = upright ? drift.upright : drift.wide;
  const read = (stageState.read[leg.from] ?? 0) * (1 - smoothstep(leg.done, 0, CROSSING.first));
  place.x += x * read;
  place.y += y * read;
  place.z += z * read;
}

/** Walks the camera along the route: it follows the way, steps, winds with the frames and widens the view at speed. */
export function Pilot({ still }) {
  const own = useRef({ x: 0, y: 0, bank: 0, before: null });

  useFrame(({ camera, size, clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const o = own.current;
    const upright = size.width < size.height;
    stageState.morph = still ? stageState.stop : damp(stageState.morph, stageState.goal, C.follow, dt);
    trackCrossing(stageState.morph, upright, still, dt);
    laneAt(leg.from, leg.done, upright, aside);
    place.set(aside.x, aside.y - stageState.landing * VOYAGE.landing, -leg.from * VOYAGE.leg - leg.done);
    if (!still) {
      driftWhileReading(upright);
      place.z += stageState.approach * VOYAGE.approach;
    }

    o.before ??= place.clone();
    shipSpeed.copy(place).sub(o.before).divideScalar(Math.max(delta, 1e-3));
    o.before.copy(place);
    const fast = still ? 0 : Math.min(1, Math.abs(shipSpeed.z) / C.warpAt);
    stageState.warp = damp(stageState.warp, fast, 5, dt);

    const { pointer: p, tilt, spin } = stageState;
    spin.angle += spin.speed * dt;
    spin.speed = damp(spin.speed, 0, S.damp, dt);
    // A leaning phone is a window you look through sideways: it moves the eye more than a pointer does.
    const at = p.active && !still && !tilt.active ? C.parallax : 0;
    o.x = damp(o.x, p.x * at, C.damp, dt);
    o.y = damp(o.y, p.y * at, C.damp, dt);
    o.bank = damp(o.bank, still ? 0 : clamp(-shipSpeed.x, -8, 8) * C.bank, C.damp, dt);
    const shake = still ? 0 : stageState.chaos * C.shake;
    const t = clock.elapsedTime * 47;

    // Steps are counted in distance: stop scrolling and you stand still.
    const inside = Math.sin(Math.PI * alongRow(leg.done)) ** 0.5 || 0;
    const step = (leg.done / walk.stride) * Math.PI;
    const roll = twistAt(leg.from, leg.done);
    laneAt(leg.from, leg.done + 6, upright, next);
    camera.position.set(
      place.x + o.x + tilt.x * T.shift[0] + Math.sin(t) * shake + Math.sin(step) * walk.sway * inside,
      place.y + o.y + tilt.y * T.shift[1] + Math.cos(t * 1.3) * shake + Math.abs(Math.sin(step)) * walk.lift * inside,
      place.z,
    );
    camera.rotation.set(o.y * -0.012 + tilt.y * T.look[1], o.x * 0.012 - tilt.x * T.look[0] - Math.atan2(next.x - aside.x, 6) * walk.yaw * inside, o.bank + roll);
    camera.fov = C.fov + C.warpFov * stageState.warp + (upright ? walk.uprightFov * inside : 0);
    camera.updateProjectionMatrix();
  }, -2);
  return null;
}
