'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

/** Walnut corner console with a glowing alabaster lamp, a scanned brass lantern and floor vase. */
export function CornerConsoleLamp({ position, side }) {
  const { colors, props } = SCENE_CONFIG;
  return (
    <group position={position}>
      <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.0, 0.62, 1.0]} />
        <PBRMaterial slot="cedar" repeat={[1, 0.6]} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.14, 0.06, 32]} />
        <meshStandardMaterial color={colors.brass} metalness={0.88} roughness={0.24} />
      </mesh>
      <mesh position={[0, 0.87, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 0.36, 32]} />
        <meshStandardMaterial color="#fff4db" emissive="#ffca7a" emissiveIntensity={1.65} roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.06, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.015, 32]} />
        <meshStandardMaterial color={colors.brass} metalness={0.88} roughness={0.22} />
      </mesh>
      <ArchvizModel slot="lantern" height={props.lanternHeight} position={[side * 0.3, 0.62, 0.28]} rotation={[0, 0.4, 0]} />
      <ArchvizModel slot="brassVase" height={props.floorBrassVaseHeight} position={[-side * 0.78, 0, 0.1]} />
    </group>
  );
}
