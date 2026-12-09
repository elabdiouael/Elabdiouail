'use client';

import { MUSEUM } from '@/config/museum.config';
import { getGlassMaterial, getSteelMaterial } from '@/scene/materials/sharedMaterials';

/** Glazed skylight pane capping the recessed atrium well, with a slim steel grid. */
export function Skylight() {
  const { skylight, atriumHeight } = MUSEUM;
  const y = atriumHeight + skylight.wellDepth;
  const w = skylight.x[1] - skylight.x[0];
  const d = skylight.z[1] - skylight.z[0];
  const cx = (skylight.x[0] + skylight.x[1]) / 2;
  const cz = (skylight.z[0] + skylight.z[1]) / 2;
  const steel = getSteelMaterial();
  const glass = getGlassMaterial();
  const ribs = [-d / 4, 0, d / 4];

  return (
    <group position={[cx, y, cz]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={glass} renderOrder={2}>
        <planeGeometry args={[w, d]} />
      </mesh>
      {ribs.map((oz) => (
        <mesh key={oz} position={[0, -0.04, oz]} material={steel} castShadow>
          <boxGeometry args={[w, 0.08, 0.05]} />
        </mesh>
      ))}
      <mesh position={[0, -0.04, 0]} material={steel} castShadow>
        <boxGeometry args={[0.05, 0.08, d]} />
      </mesh>
    </group>
  );
}
