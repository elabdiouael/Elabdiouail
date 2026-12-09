'use client';

import { SCENE_CONFIG } from '@/config/scene.config';

/** Wall-mounted switch (rocker) or duplex outlet plate, brushed-brass trimmed. */
export function WallPlate({ position, rotation, type = 'switch' }) {
  const { microDetails: m, colors } = SCENE_CONFIG;
  const [w, h] = type === 'switch' ? m.switchSize : m.outletSize;
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, m.plateDepth / 2]} castShadow receiveShadow>
        <boxGeometry args={[w, h, m.plateDepth]} />
        <meshStandardMaterial color={m.plateColor} roughness={0.35} />
      </mesh>
      {type === 'switch' ? (
        <mesh position={[0, 0, m.plateDepth + 0.003]} rotation={[0.08, 0, 0]}>
          <boxGeometry args={[w * 0.32, h * 0.5, 0.006]} />
          <meshStandardMaterial color={colors.brass} metalness={0.9} roughness={0.3} />
        </mesh>
      ) : (
        [-1, 1].map((s) => (
          <mesh key={s} position={[0, s * h * 0.2, m.plateDepth + 0.001]}>
            <circleGeometry args={[w * 0.17, 20]} />
            <meshStandardMaterial color={m.socketColor} roughness={0.6} />
          </mesh>
        ))
      )}
    </group>
  );
}
