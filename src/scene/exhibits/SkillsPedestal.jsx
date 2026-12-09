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

/** Concrete monolith: honed travertine cap, angled illuminated display, shadow-gap toe-kick with 2700K LED. */
export function SkillsPedestal() {
  const { skills: k, colors } = SCENE_CONFIG;
  const data = useMemo(() => ({ pillars: SKILL_PILLARS, accent: colors.accentEmerald }), [colors.accentEmerald]);
  const texture = useCanvasTexture(drawSkills, k.canvasWidth, Math.round((k.canvasWidth * k.d) / k.w), data);
  const ref = useFocusRegistration(SKILLS_EXHIBIT.id);
  const [x, , z] = k.position;
  // Lift the tilted display so its low edge rests on the cap instead of cutting into it.
  const lift = ((k.d - 0.1) / 2) * Math.sin(k.topTilt) + 0.014;

  return (
    <group position={[x, 0, z]} rotation={SKILLS_EXHIBIT.rotation}>
      <GroundedMonolith name="shell_monolith_skills" w={k.w} h={k.h} d={k.d} capFinish="stone" capColor={k.capColor}>
        <SurfaceMaterial finish="concrete" />
      </GroundedMonolith>
      <mesh position={[0, k.h + lift - 0.012, 0.02]} rotation={[-Math.PI / 2 + k.topTilt, 0, 0]} castShadow>
        <boxGeometry args={[k.w - 0.08, k.d - 0.06, 0.02]} />
        <meshStandardMaterial color="#1d1f23" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh ref={ref} position={[0, k.h + lift, 0.02]} rotation={[-Math.PI / 2 + k.topTilt, 0, 0]}>
        <planeGeometry args={[k.w - 0.12, k.d - 0.1]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveMap={texture} emissiveIntensity={1.05} roughness={0.15} />
      </mesh>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[k.w / 2, 0.6, k.d / 2]} position={[0, 0.6, 0]} />
      </RigidBody>
    </group>
  );
}
