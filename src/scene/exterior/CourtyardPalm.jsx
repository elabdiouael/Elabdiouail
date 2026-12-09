'use client';

import * as THREE from 'three';

/** Date palm silhouette: two-segment ringed trunk + arching sculpted fronds. */
export function CourtyardPalm({ position, scale = 1, frondGeo }) {
  const frondAngles = [0, 0.58, 1.15, 1.75, 2.35, 2.95, 3.55, 4.15, 4.75, 5.35, 5.9];
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.3, 0]} rotation={[0.05, 0, 0.03]} castShadow>
        <cylinderGeometry args={[0.15, 0.23, 2.6, 12]} />
        <meshStandardMaterial color="#6a503b" roughness={0.92} />
      </mesh>
      <mesh position={[0.08, 3.45, 0.1]} rotation={[0.08, 0, -0.02]} castShadow>
        <cylinderGeometry args={[0.11, 0.15, 2.1, 12]} />
        <meshStandardMaterial color="#755a43" roughness={0.92} />
      </mesh>
      <group position={[0.14, 4.42, 0.16]}>
        {frondAngles.map((ang, idx) => (
          <mesh
            key={idx}
            geometry={frondGeo}
            rotation={[0.25 + (idx % 3) * 0.12, ang, 0]}
            scale={[1.05, 1.0, 1.0 + (idx % 2) * 0.18]}
            castShadow
          >
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#456336' : '#577743'}
              roughness={0.78}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

