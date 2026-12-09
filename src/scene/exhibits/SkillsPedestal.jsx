'use client';

import { useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { SKILL_PILLARS } from '@/data/cv';
import { SKILLS_EXHIBIT } from '@/data/exhibitRegistry';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { drawSkills } from '@/scene/exhibits/drawCvPanels';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

/** Concrete pedestal with an angled illuminated display top and a warm under-glow. */
export function SkillsPedestal() {
  const { skills: k, colors } = SCENE_CONFIG;
  const data = useMemo(() => ({ pillars: SKILL_PILLARS, accent: colors.accentEmerald }), [colors.accentEmerald]);
  const texture = useCanvasTexture(drawSkills, k.canvasWidth, Math.round((k.canvasWidth * k.d) / k.w), data);
  const ref = useFocusRegistration(SKILLS_EXHIBIT.id);
  const [x, , z] = k.position;

  return (
    <group position={[x, 0, z]} rotation={SKILLS_EXHIBIT.rotation}>
      <WorldBox args={[k.w, k.h, k.d]} position={[0, k.h / 2 + 0.02, 0]} tile={1} castShadow receiveShadow>
        <SurfaceMaterial finish="concrete" />
      </WorldBox>
      <mesh position={[0, 0.01, 0]}>
        <boxGeometry args={[k.w - 0.06, 0.02, k.d - 0.06]} />
        <meshStandardMaterial color="#000000" emissive="#ffd9a8" emissiveIntensity={1.6} toneMapped={false} />
      </mesh>
      <mesh ref={ref} position={[0, k.h + 0.03, 0.02]} rotation={[-Math.PI / 2 + k.topTilt, 0, 0]}>
        <planeGeometry args={[k.w - 0.12, k.d - 0.1]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveMap={texture} emissiveIntensity={1.05} roughness={0.15} />
      </mesh>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[k.w / 2, 0.6, k.d / 2]} position={[0, 0.6, 0]} />
      </RigidBody>
    </group>
  );
}
