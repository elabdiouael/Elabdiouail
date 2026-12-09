'use client';

import { useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { PROFILE } from '@/data/cv';
import { ABOUT_EXHIBIT } from '@/data/exhibitRegistry';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { drawReception } from '@/scene/exhibits/drawCvPanels';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

const DATA = { profile: PROFILE };

/** Minimal concrete reception monolith with an oak top, engraved name and recessed under-glow. */
export function ReceptionPlinth() {
  const { reception: r } = SCENE_CONFIG;
  const texture = useCanvasTexture(drawReception, r.canvasWidth, Math.round(r.canvasWidth * 0.3), DATA);
  const ref = useFocusRegistration(ABOUT_EXHIBIT.id);
  const glow = r.glowHeight;

  return (
    <group position={r.position}>
      <WorldBox args={[r.w, r.h - glow - 0.04, r.d]} position={[0, glow + (r.h - glow - 0.04) / 2, 0]} tile={1} castShadow receiveShadow>
        <SurfaceMaterial finish="concrete" />
      </WorldBox>
      <WorldBox args={[r.w + 0.04, 0.04, r.d + 0.04]} position={[0, r.h - 0.02, 0]} tile={1} castShadow receiveShadow>
        <SurfaceMaterial finish="oak" />
      </WorldBox>
      <mesh position={[0, glow / 2, 0]}>
        <boxGeometry args={[r.w - 0.08, glow, r.d - 0.08]} />
        <meshStandardMaterial color="#000000" emissive="#ffcf94" emissiveIntensity={2.2} toneMapped={false} />
      </mesh>
      <mesh ref={ref} position={[0, r.h * 0.52, r.d / 2 + 0.002]}>
        <planeGeometry args={[r.w * 0.9, r.w * 0.9 * 0.3]} />
        <meshStandardMaterial map={texture} transparent roughness={0.8} depthWrite={false} />
      </mesh>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[r.w / 2, r.h / 2, r.d / 2]} position={[0, r.h / 2, 0]} />
      </RigidBody>
    </group>
  );
}
