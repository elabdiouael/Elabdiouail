'use client';

import { useMemo } from 'react';
import { SCENE_CONFIG } from '@/config/scene.config';
import { drawTimelinePlaque } from '@/scene/exhibits/drawCvPanels';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { getSteelMaterial } from '@/scene/materials/sharedMaterials';

/** Backlit career light-box: satin frame, emissive printed face, soft halo on the wall. */
export function TimelinePlaque({ exhibit, index, total }) {
  const { timeline: t, colors } = SCENE_CONFIG;
  const accent = index === total - 1 ? colors.accentEmerald : colors.accentBlue;
  const data = useMemo(() => ({ entry: exhibit, accent, index, total }), [exhibit, accent, index, total]);
  const texture = useCanvasTexture(drawTimelinePlaque, t.canvasWidth, Math.round((t.canvasWidth * t.h) / t.w), data);
  const ref = useFocusRegistration(exhibit.id);

  return (
    <group position={exhibit.position} rotation={exhibit.rotation}>
      <mesh position={[0, 0, -t.standoff / 2]} material={getSteelMaterial()} castShadow>
        <boxGeometry args={[t.w + 0.04, t.h + 0.04, t.depth]} />
      </mesh>
      <mesh ref={ref} position={[0, 0, -t.standoff / 2 + t.depth / 2 + 0.001]}>
        <planeGeometry args={[t.w, t.h]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveMap={texture} emissiveIntensity={0.95} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, -t.standoff + 0.002]}>
        <planeGeometry args={[t.w + 0.5, t.h + 0.5]} />
        <meshBasicMaterial color="#fff4e2" transparent opacity={0.08} depthWrite={false} />
      </mesh>
    </group>
  );
}
