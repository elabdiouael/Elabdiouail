'use client';

import { RoundedBox } from '@react-three/drei';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { FURNITURE } from '@/config/furniture.config';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getSteelMaterial } from '@/scene/materials/sharedMaterials';

/** Backless museum viewing bench: dark leather cushion on a satin steel frame. */
export function GalleryBench({ position, rotY }) {
  const b = FURNITURE.bench;
  const { colors, materials: m } = SCENE_CONFIG;
  const steel = getSteelMaterial();
  const frameY = b.seatHeight - b.cushion;
  const legX = b.length / 2 - b.legInset;
  const legZ = b.depth / 2 - 0.06;

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <RoundedBox args={[b.length, b.cushion, b.depth]} radius={0.035} smoothness={4} position={[0, frameY + b.cushion / 2, 0]} castShadow receiveShadow>
        <PBRMaterial slot="leather" repeat={[2.2, 0.6]} color={colors.leather} roughness={m.leather.roughness} normalScale={m.leather.normalScale} />
      </RoundedBox>
      <mesh position={[0, frameY - 0.015, 0]} material={steel} castShadow>
        <boxGeometry args={[b.length - 0.1, 0.03, b.depth - 0.08]} />
      </mesh>
      {[[-legX, -legZ], [-legX, legZ], [legX, -legZ], [legX, legZ]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, (frameY - 0.03) / 2, z]} material={steel} castShadow>
          <boxGeometry args={[b.legSize, frameY - 0.03, b.legSize]} />
        </mesh>
      ))}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[b.length / 2, b.seatHeight / 2, b.depth / 2]} position={[0, b.seatHeight / 2, 0]} />
      </RigidBody>
    </group>
  );
}
