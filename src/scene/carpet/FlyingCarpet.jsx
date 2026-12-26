'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CARPET } from '@/config/carpet.config';
import { ROBOT } from '@/config/robot.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { buildCarpet } from '@/lib/carpet/carpetGeometry';
import { carpetPose } from '@/lib/carpet/carpetPose';
import { attachRipple } from '@/lib/carpet/carpetRipple';
import { weaveCarpet } from '@/lib/carpet/carpetTexture';
import { attachKeyLight } from '@/scene/materials/keyLightChunk';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useAllStars } from '@/store/useStarStore';
import { CarpetShadow } from './CarpetShadow';
import { createRide, updateRide } from './carpetRide';
import { createRideMusic } from './rideMusic';
import { StarDust } from './StarDust';

const { light } = CARPET;
const noRay = () => null;

function weave(dyes) {
  const key = { position: new THREE.Vector3(), color: new THREE.Color(light.color), level: light.intensity };
  const uniforms = { uWave: { value: 0 }, uClock: { value: 0 } };
  const map = weaveCarpet(dyes);
  const material = new THREE.MeshStandardMaterial({ map, roughness: 0.94, side: THREE.DoubleSide });
  attachKeyLight(material, key);
  attachRipple(material, uniforms);
  return { key, uniforms, map, material };
}

/**
 * Bsat rri7: a carpet that waits in the entrance hall. Sit on it and it flies you through every
 * room with Zelli at the front, then brings you back. carpetRide.js moves it, the rest follows its pose.
 */
export function FlyingCarpet() {
  const reduced = useReducedMotionRef();
  const golden = useAllStars();
  const body = useRef(null);
  const ride = useRef(null);
  const music = useRef(null);
  const geometry = useMemo(() => buildCarpet(), []);
  const cloth = useMemo(() => weave(golden ? 'gold' : 'wool'), [golden]);
  const live = useRef(cloth);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => [cloth.map, cloth.material].forEach((r) => r.dispose()), [cloth]);
  useEffect(() => () => music.current?.stop(), []);
  useLayoutEffect(() => {
    live.current = cloth;
    body.current.layers.set(ROBOT.layer);
  }, [cloth]);

  // Before the camera (priority 0), which sits on it.
  useFrame(({ clock }, delta) => {
    updateRide((ride.current ??= createRide()), delta, clock.elapsedTime, reduced.current);
    (music.current ??= createRideMusic()).update();
    const { x, y, z, yaw, climb, bank, shown, wave } = carpetPose;
    body.current.position.set(x, y, z);
    body.current.rotation.set(-climb, yaw, -bank, 'YXZ');
    body.current.scale.set(Math.max(0.001, shown), 1, 1);
    body.current.visible = shown > 0.01;

    const { key, uniforms } = live.current;
    key.position.set(x + light.offset[0], y + light.offset[1], z + light.offset[2]);
    key.level = THREE.MathUtils.damp(key.level, light.intensity * (light.zones[zoneAt(x, z)] ?? 1), light.lambda, delta);
    key.color.set(light.color).multiplyScalar(key.level);
    uniforms.uWave.value = wave;
    uniforms.uClock.value = clock.elapsedTime;
  }, -1);

  return (
    <>
      <mesh ref={body} geometry={geometry} material={cloth.material} frustumCulled={false} raycast={noRay} />
      <CarpetShadow />
      <StarDust />
    </>
  );
}
