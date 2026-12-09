'use client';

import { ATMOSPHERE } from '@/config/atmosphere.config';
import { SwayingModel } from '@/scene/atmosphere/SwayingModel';

/** Gnarled olive trunk crowned by clustered scanned foliage that sways in the wind. */
export function OliveTree({ position, scale = 1, groundY }) {
  const { olive } = ATMOSPHERE;
  return (
    <group position={[position[0], groundY, position[1]]} scale={scale}>
      <mesh position={[0, olive.trunkHeight / 2, 0]} rotation={[0.05, 0, -0.07]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, olive.trunkHeight, 10]} />
        <meshStandardMaterial color={olive.trunkColor} roughness={0.95} />
      </mesh>
      <mesh position={[0.24, olive.trunkHeight * 0.8, 0.1]} rotation={[0.2, 0, -0.55]} castShadow>
        <cylinderGeometry args={[0.05, 0.09, 0.85, 8]} />
        <meshStandardMaterial color={olive.trunkColor} roughness={0.95} />
      </mesh>
      {olive.canopy.map((c, i) => (
        <SwayingModel
          key={i}
          slot={c.slot}
          height={c.height}
          position={c.offset}
          rotation={[0, c.rotY, 0]}
          baseY={groundY + c.offset[1] * scale}
        />
      ))}
    </group>
  );
}
