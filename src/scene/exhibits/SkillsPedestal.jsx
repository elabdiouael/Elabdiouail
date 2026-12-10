'use client';

import { useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { SKILL_PILLARS } from '@/data/cv';
import { SKILLS_EXHIBIT } from '@/data/exhibitRegistry';
import { GroundedMonolith } from '@/scene/architecture/GroundedMonolith';
import { drawSkills } from '@/scene/exhibits/drawCvPanels';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { SkillsVitrine } from './SkillsVitrine';

/** Travertine plinth: angled illuminated skills display + glass artifact vitrine, shadow-gap toe-kick with 2700K LED. */
export function SkillsPedestal() {
  const { skills: k, colors } = SCENE_CONFIG;
  const data = useMemo(() => ({ pillars: SKILL_PILLARS, accent: colors.accentEmerald }), [colors.accentEmerald]);
  const texture = useCanvasTexture(drawSkills, k.canvasWidth, Math.round((k.canvasWidth * k.displayDepth) / k.w), data);
  const ref = useFocusRegistration(SKILLS_EXHIBIT.id);
  const [x, , z] = k.position;
  // Lift the tilted display so its low edge rests on the cap instead of cutting into it.
  const lift = ((k.displayDepth - 0.04) / 2) * Math.sin(k.topTilt) + 0.014;
  const dz = k.d / 2 - k.displayDepth / 2 - 0.02;

  return (
    <group position={[x, 0, z]} rotation={SKILLS_EXHIBIT.rotation}>
      <GroundedMonolith name="shell_monolith_skills" w={k.w} h={k.h} d={k.d} capFinish="stone" capColor={k.capColor}>
        <SurfaceMaterial finish="stone" color={k.capColor} />
      </GroundedMonolith>
      <mesh position={[0, k.h + lift - 0.012, dz]} rotation={[-Math.PI / 2 + k.topTilt, 0, 0]} castShadow>
        <boxGeometry args={[k.w - 0.08, k.displayDepth, 0.02]} />
        <meshStandardMaterial color="#1d1f23" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh ref={ref} position={[0, k.h + lift, dz]} rotation={[-Math.PI / 2 + k.topTilt, 0, 0]}>
        <planeGeometry args={[k.w - 0.12, k.displayDepth - 0.04]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveMap={texture} emissiveIntensity={1.05} roughness={0.15} />
      </mesh>
      <group position={[0, k.h + 0.04, 0]}>
        <SkillsVitrine width={k.w} />
      </group>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[k.w / 2, 0.6, k.d / 2]} position={[0, 0.6, 0]} />
      </RigidBody>
    </group>
  );
}
