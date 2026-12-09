'use client';

import { SCENE_CONFIG } from '@/config/scene.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';

/** Gnarled olive trunk crowned by a real scanned foliage mass (Poly Haven shrub) + optional bougainvillea. */
export function OliveTree({ position, scale = 1, variant = 'shrubA', hasBlooms = false }) {
  const { exterior: ex, colors } = SCENE_CONFIG;
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.8, 0]} rotation={[0.04, 0, -0.06]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, 1.6, 10]} />
        <meshStandardMaterial color="#5d4a3a" roughness={0.95} />
      </mesh>
      <mesh position={[0.22, 1.35, 0.1]} rotation={[0.2, 0, -0.5]} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 0.8, 8]} />
        <meshStandardMaterial color="#5d4a3a" roughness={0.95} />
      </mesh>
      <ArchvizModel slot={variant} height={ex.oliveCanopyHeight} position={[0, ex.oliveCanopyLift, 0]} />
      {hasBlooms && (
        <ArchvizModel slot="shrubB" height={1.2} position={[0.9, 0, 0.6]} rotation={[0, 1.2, 0]} />
      )}
      {hasBlooms &&
        [[0.95, 1.05, 0.72], [0.62, 0.9, 0.95], [1.2, 0.8, 0.4]].map((p) => (
          <mesh key={p.join()} position={p}>
            <dodecahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial color={colors.bougainvillea} roughness={0.85} />
          </mesh>
        ))}
    </group>
  );
}
