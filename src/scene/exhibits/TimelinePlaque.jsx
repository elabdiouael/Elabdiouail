'use client';

import { useMemo } from 'react';
import { SCENE_CONFIG } from '@/config/scene.config';
import { drawTimelinePlaque } from '@/scene/exhibits/drawCvPanels';
import { FrameDropShadow } from '@/scene/exhibits/FrameDropShadow';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { getSteelMaterial } from '@/scene/materials/sharedMaterials';

/**
 * Career plaque as a floating museum frame: slim dark anodized frame held
 * `standoff` off the wall on four pins, backlit print, soft baked drop shadow.
 * Group origin = `standoff` in front of the wall face.
 */
export function TimelinePlaque({ exhibit, index, total }) {
  const { timeline: t, colors } = SCENE_CONFIG;
  const accent = index === total - 1 ? colors.accentEmerald : colors.accentBlue;
  const data = useMemo(() => ({ entry: exhibit, accent, index, total }), [exhibit, accent, index, total]);
  const texture = useCanvasTexture(drawTimelinePlaque, t.canvasWidth, Math.round((t.canvasWidth * t.h) / t.w), data);
  const ref = useFocusRegistration(exhibit.id);
  const steel = getSteelMaterial();
  const fw = t.w + t.frame * 2;
  const fh = t.h + t.frame * 2;
  const pins = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => [sx * (t.w / 2 - 0.06), sy * (t.h / 2 - 0.06)]);

  return (
    <group position={exhibit.position} rotation={exhibit.rotation}>
      <mesh position={[0, 0, t.depth / 2]} material={steel} castShadow>
        <boxGeometry args={[fw, fh, t.depth]} />
      </mesh>
      <mesh ref={ref} position={[0, 0, t.depth + 0.001]}>
        <planeGeometry args={[t.w, t.h]} />
        <meshStandardMaterial color="#000000" emissive="#ffffff" emissiveMap={texture} emissiveIntensity={0.95} roughness={0.4} />
      </mesh>
      {pins.map(([x, y]) => (
        <mesh key={`${x}${y}`} position={[x, y, -t.standoff / 2]} rotation={[Math.PI / 2, 0, 0]} material={steel}>
          <cylinderGeometry args={[0.008, 0.008, t.standoff, 8]} />
        </mesh>
      ))}
      <FrameDropShadow w={fw} h={fh} standoff={t.standoff} />
    </group>
  );
}
