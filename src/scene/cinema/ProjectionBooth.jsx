'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { LIGHT_LAYERS } from '@/scene/materials/bakedLightChunk';
import { getSteelMaterial } from '@/scene/materials/sharedMaterials';
import { HALL } from './geometry/buildHallShell';

const FRAME = 0.05;
const DEPTH = 0.07;

/** Projection port high in the back wall: steel frame, dark glass and the glowing lens. */
export function ProjectionBooth() {
  const { booth: b } = CINEMA;
  const lens = useRef(null);
  const white = useMemo(() => new THREE.Color(b.lensColor), [b.lensColor]);
  useFrame(() => lens.current?.color.copy(LIGHT_LAYERS.film.value).multiplyScalar(b.lensGain).add(white));
  return (
    <group position={[b.x, b.y, HALL.z[1]]} rotation={[0, Math.PI, 0]}>
      <mesh position={[0, 0, DEPTH / 2]} material={getSteelMaterial()}>
        <boxGeometry args={[b.w + FRAME * 2, b.h + FRAME * 2, DEPTH]} />
      </mesh>
      <mesh position={[0, 0, DEPTH + 0.002]}>
        <planeGeometry args={[b.w, b.h]} />
        <meshStandardMaterial color="#050506" roughness={0.12} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0, DEPTH + 0.006]}>
        <circleGeometry args={[b.lensRadius, 24]} />
        <meshBasicMaterial ref={lens} toneMapped={false} />
      </mesh>
    </group>
  );
}
