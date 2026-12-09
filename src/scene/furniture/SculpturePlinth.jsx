'use client';

import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { FURNITURE } from '@/config/furniture.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';

/** Matte white gallery plinth with an optional scanned sculpture resting flush on top. */
export function SculpturePlinth({ pos, size, object }) {
  const [w, h, d] = size;
  return (
    <group position={pos}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color={FURNITURE.plinthColor} roughness={0.85} />
      </mesh>
      {object && <ArchvizModel slot={object.slot} height={object.height} position={[0, h, 0]} rotation={[0, object.rotY, 0]} />}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[w / 2, h / 2, d / 2]} position={[0, h / 2, 0]} />
      </RigidBody>
    </group>
  );
}
