'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DETAILS } from '@/config/details.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { moodState } from '@/lib/moodState';
import { getRippleNormal } from '../courtyardTextures';
import { createWaterMaterial } from '../waterMaterial';
import { buildFallingWater, createFallingWaterMaterial } from './fallingWater';
import { buildBowl, buildDrum, buildSpout, buildSurfaces } from './fountainGeometry';

const { position, colors, streams, light, ripple } = DETAILS.fountain;
const noRay = () => null;
const WHITE = new THREE.Color('#ffffff');

function build() {
  const waves = getRippleNormal().clone(); // its own speed: the pool scrolls the original
  waves.repeat.setScalar(ripple.tile);
  const water = createWaterMaterial({ color: colors.water, roughness: 0.06, envMapIntensity: 1, normalMap: waves, normalScale: ripple.normalScale, rippleSpeed: ripple.speed, fresnel: [0.5, 1.7] });
  return {
    tick: water.tick,
    owned: [waves],
    still: [
      ['drum', buildDrum(), new THREE.MeshStandardMaterial({ color: colors.stone, roughness: 0.62 })],
      ['bowl', buildBowl(), new THREE.MeshStandardMaterial({ color: colors.bowl, roughness: 0.38 })],
      ['spout', buildSpout(), new THREE.MeshStandardMaterial({ color: colors.brass, metalness: 1, roughness: 0.28 })],
      ['water', buildSurfaces(), water.material],
    ],
    falls: [buildFallingWater(), createFallingWaterMaterial()],
  };
}

/** The fountain in the courtyard pool, across from the lounge chairs: five small draws, no light of its own. */
export function Fountain() {
  const reduced = useReducedMotionRef();
  const r = useMemo(() => build(), []);
  const falling = useRef(null);
  useEffect(() => () => [...r.owned, ...r.still.flatMap(([, ...parts]) => parts), ...r.falls].forEach((x) => x.dispose()), [r]);

  useFrame(({ clock }, delta) => {
    const { uTime, uLight } = falling.current.material.uniforms;
    uLight.value.copy(moodState.horizon).lerp(WHITE, 0.6).multiplyScalar(THREE.MathUtils.lerp(light.day, light.night, moodState.glow));
    if (reduced.current) return;
    r.tick(Math.min(delta, 0.1));
    uTime.value = clock.elapsedTime * streams.speed;
  });

  return (
    <group position={position}>
      {r.still.map(([key, geometry, material]) => (
        <mesh key={key} geometry={geometry} material={material} castShadow={key !== 'water'} receiveShadow raycast={noRay} />
      ))}
      <mesh ref={falling} geometry={r.falls[0]} material={r.falls[1]} renderOrder={2} raycast={noRay} />
    </group>
  );
}
