'use client';

import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { FURNITURE } from '@/config/furniture.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { ContactShadows } from '@/scene/furniture/ContactShadows';
import { GalleryBench } from '@/scene/furniture/GalleryBench';
import { SculpturePlinth } from '@/scene/furniture/SculpturePlinth';

/** Benches, lounge seating, planting and plinths from furniture.config.js. */
export function FurnitureLayout() {
  return (
    <group>
      {FURNITURE.benches.map((b) => (
        <GalleryBench key={b.key} position={b.pos} rotY={b.rotY} />
      ))}
      {FURNITURE.models.map((m) => (
        <group key={m.key}>
          <ArchvizModel slot={m.slot} height={m.height} position={m.pos} rotation={[0, m.rotY, 0]} />
          {m.shadow && (
            <RigidBody type="fixed" colliders={false} position={m.pos} rotation={[0, m.rotY, 0]}>
              <CuboidCollider args={[m.shadow[0] * 0.4, 0.5, m.shadow[1] * 0.4]} position={[0, 0.5, 0]} />
            </RigidBody>
          )}
        </group>
      ))}
      {FURNITURE.plinths.map((p) => (
        <SculpturePlinth key={p.key} pos={p.pos} size={p.size} object={p.object} />
      ))}
      <ContactShadows />
    </group>
  );
}
