'use client';

import { useEffect, useMemo } from 'react';
import { SCENE_CONFIG } from '@/config/scene.config';
import { SKILL_PILLARS } from '@/data/cv';
import { createObjectMaterial } from '@/scene/materials/objectMaterial';
import { buildCoreSamples } from './buildCoreSamples';

/**
 * Glass-and-bronze vitrine on the skills plinth. Under its hood stand the core samples of
 * the skills: one per pillar, in the order of the columns printed in front of it.
 */
export function SkillsVitrine({ width }) {
  const v = SCENE_CONFIG.skills.vitrine;
  const w = width - v.inset * 2;
  const cores = useMemo(() => ({ geometry: buildCoreSamples(SKILL_PILLARS, w, v), material: createObjectMaterial() }), [w, v]);
  useEffect(() => () => {
    cores.geometry.dispose();
    cores.material.dispose();
  }, [cores]);

  const { frame, height: h } = v;
  return (
    <group position={[0, 0, v.z]}>
      <mesh position={[0, frame / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, frame, v.depth]} />
        <meshStandardMaterial color={v.frameColor} metalness={0.85} roughness={0.35} />
      </mesh>
      <mesh args={[cores.geometry, cores.material]} position={[0, frame, 0]} receiveShadow userData={{ noMerge: true }} />
      {/* Low-iron glass hood (no transmission pass). */}
      <mesh position={[0, frame + h / 2, 0]} renderOrder={2}>
        <boxGeometry args={[w, h, v.depth]} />
        <meshStandardMaterial color="#eef3f2" transparent opacity={v.glassOpacity} roughness={0.05} envMapIntensity={1.7} depthWrite={false} />
      </mesh>
      <mesh position={[0, frame + h + frame / 4, 0]} castShadow>
        <boxGeometry args={[w + 0.01, frame / 2, v.depth + 0.01]} />
        <meshStandardMaterial color={v.frameColor} metalness={0.85} roughness={0.35} />
      </mesh>
    </group>
  );
}
