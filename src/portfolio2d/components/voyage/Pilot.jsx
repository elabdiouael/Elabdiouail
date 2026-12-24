'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { shipAt } from '@/portfolio2d/components/voyage/path';
import { shipSpeed } from '@/portfolio2d/components/voyage/shipSpeed';

const { camera: C } = VOYAGE;
const place = new THREE.Vector3();

/** Flies the camera along the route: drifts with the pointer, banks into turns, and widens the view at speed. */
export function Pilot({ still }) {
  const own = useRef({ x: 0, y: 0, bank: 0, before: null });

  useFrame(({ camera, size, clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const o = own.current;
    const upright = size.width < size.height;
    stageState.morph = still ? Math.round(stageState.goal) : THREE.MathUtils.damp(stageState.morph, stageState.goal, C.follow, dt);
    shipAt(stageState.morph, upright, place);
    place.y -= stageState.landing * VOYAGE.landing;
    if (!still) place.z += stageState.approach * VOYAGE.approach;

    o.before ??= place.clone();
    shipSpeed.copy(place).sub(o.before).divideScalar(Math.max(delta, 1e-3));
    o.before.copy(place);
    const fast = still ? 0 : Math.min(1, Math.abs(shipSpeed.z) / C.warpAt);
    stageState.warp = THREE.MathUtils.damp(stageState.warp, fast, 5, dt);

    const p = stageState.pointer;
    o.x = THREE.MathUtils.damp(o.x, p.active && !still ? p.x * C.parallax : 0, C.damp, dt);
    o.y = THREE.MathUtils.damp(o.y, p.active && !still ? p.y * C.parallax : 0, C.damp, dt);
    o.bank = THREE.MathUtils.damp(o.bank, still ? 0 : THREE.MathUtils.clamp(-shipSpeed.x, -8, 8) * C.bank, C.damp, dt);
    const shake = still ? 0 : stageState.chaos * C.shake;
    const t = clock.elapsedTime * 47;
    camera.position.set(place.x + o.x + Math.sin(t) * shake, place.y + o.y + Math.cos(t * 1.3) * shake, place.z);
    camera.rotation.set(o.y * -0.012, o.x * 0.012, o.bank);
    camera.fov = C.fov + C.warpFov * stageState.warp;
    camera.updateProjectionMatrix();
  }, -2);
  return null;
}
