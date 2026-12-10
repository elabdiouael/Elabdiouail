'use client';

import { useMemo } from 'react';
import { SCENE_CONFIG } from '@/config/scene.config';
import { drawTimelinePlaque } from '@/scene/exhibits/drawCvPanels';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';

/**
 * Career plaque's backlit print. Its frame, pins and drop shadow are instanced
 * for all plaques in TimelineHardware. Group origin = `standoff` in front of the wall.
 */
export function TimelinePlaque({ exhibit, index, total }) {
  const { timeline: t, colors } = SCENE_CONFIG;
  const accent = index === total - 1 ? colors.accentEmerald : colors.accentBlue;
  const data = useMemo(() => ({ entry: exhibit, accent, index, total }), [exhibit, accent, index, total]);
  const texture = useCanvasTexture(drawTimelinePlaque, t.canvasWidth, Math.round((t.canvasWidth * t.h) / t.w), data);
  const ref = useFocusRegistration(exhibit.id);

  return (
    <group position={exhibit.position} rotation={exhibit.rotation}>
      <mesh ref={ref} position={[0, 0, t.depth + 0.001]}>
        <planeGeometry args={[t.w, t.h]} />
        <meshStandardMaterial map={texture} emissive="#ffffff" emissiveMap={texture} emissiveIntensity={SCENE_CONFIG.timeline.backlight} roughness={0.55} />
      </mesh>
    </group>
  );
}
