'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DETAILS } from '@/config/details.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { moodState } from '@/lib/moodState';
import { getRippleNormal } from '../courtyardTextures';
import { createWaterMaterial } from '../waterMaterial';
import { drawFountainTiles } from './drawFountainTiles';
import { buildFallingWater, createFallingWaterMaterial } from './fallingWater';
import { buildBasinWall, buildFinial, buildMarble, buildPetals, buildSurfaces } from './fountainGeometry';

const { position, colors, tiles, streams, light, petals, ripple } = DETAILS.fountain;
const noRay = () => null;
const WHITE = new THREE.Color('#ffffff');

function build() {
  const picture = drawFountainTiles(tiles);
  const waves = getRippleNormal().clone(); // its own speed: the pool scrolls the original
  waves.repeat.setScalar(ripple.tile);
  const water = createWaterMaterial({ color: colors.water, roughness: 0.06, envMapIntensity: 1, normalMap: waves, normalScale: ripple.normalScale, rippleSpeed: ripple.speed, fresnel: [0.5, 1.7] });
  return {
    tick: water.tick,
    owned: [picture, waves],
    still: [
      ['tiles', buildBasinWall(), new THREE.MeshStandardMaterial({ map: picture, roughness: 0.22 })],
      ['marble', buildMarble(), new THREE.MeshStandardMaterial({ color: colors.marble, roughness: 0.36 })],
      ['finial', buildFinial(), new THREE.MeshStandardMaterial({ color: colors.brass, metalness: 1, roughness: 0.28 })],
      ['water', buildSurfaces(), water.material],
    ],
    petals: [buildPetals(), new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 })],
    falls: [buildFallingWater(), createFallingWaterMaterial()],
  };
}

/** The khessa in the courtyard pool, across from the lounge chairs: six small draws, no light of its own. */
export function Fountain() {
  const reduced = useReducedMotionRef();
  const r = useMemo(() => build(), []);
  const drifting = useRef(null);
  const falling = useRef(null);
  useEffect(() => () => [...r.owned, ...r.still.flatMap(([, ...parts]) => parts), ...r.petals, ...r.falls].forEach((x) => x.dispose()), [r]);

  useFrame(({ clock }, delta) => {
    const { uTime, uLight } = falling.current.material.uniforms;
    uLight.value.copy(moodState.horizon).lerp(WHITE, 0.6).multiplyScalar(THREE.MathUtils.lerp(light.day, light.night, moodState.glow));
    if (reduced.current) return;
    r.tick(Math.min(delta, 0.1));
    uTime.value = clock.elapsedTime * streams.speed;
    drifting.current.rotation.y = clock.elapsedTime * petals.drift;
  });

  return (
    <group position={position}>
      {r.still.map(([key, geometry, material]) => (
        <mesh key={key} geometry={geometry} material={material} castShadow={key !== 'water'} receiveShadow raycast={noRay} />
      ))}
      <mesh ref={drifting} geometry={r.petals[0]} material={r.petals[1]} raycast={noRay} />
      <mesh ref={falling} geometry={r.falls[0]} material={r.falls[1]} renderOrder={2} raycast={noRay} />
    </group>
  );
}
