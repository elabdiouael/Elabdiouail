'use client';

import { useMemo } from 'react';
import { SCENE_CONFIG } from '@/config/scene.config';
import { PROFILE } from '@/data/cv';
import { CV_HEADER_EXHIBIT } from '@/data/exhibitRegistry';
import { drawCvHeader } from '@/scene/exhibits/drawCvPanels';
import { FrameDropShadow } from '@/scene/exhibits/FrameDropShadow';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { getSteelMaterial } from '@/scene/materials/sharedMaterials';

/** Biography header: matte acrylic panel floating on four brushed pin-standoffs. */
export function CvHeaderWall() {
  const { cvHeader: c, colors } = SCENE_CONFIG;
  const data = useMemo(() => ({ profile: PROFILE, accent: colors.accentBlue }), [colors.accentBlue]);
  const texture = useCanvasTexture(drawCvHeader, c.canvasWidth, Math.round((c.canvasWidth * c.h) / c.w), data);
  const ref = useFocusRegistration(CV_HEADER_EXHIBIT.id);
  const steel = getSteelMaterial();
  const pins = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => [sx * (c.w / 2 - 0.08), sy * (c.h / 2 - 0.08)]);

  return (
    <group position={CV_HEADER_EXHIBIT.position} rotation={CV_HEADER_EXHIBIT.rotation}>
      <mesh position={[0, 0, 0.012]} castShadow receiveShadow>
        <boxGeometry args={[c.w, c.h, 0.012]} />
        <meshStandardMaterial color="#f2f0eb" roughness={0.6} />
      </mesh>
      <mesh ref={ref} position={[0, 0, 0.0185]}>
        <planeGeometry args={[c.w, c.h]} />
        <meshStandardMaterial map={texture} roughness={0.55} />
      </mesh>
      {pins.map(([x, y]) => (
        <mesh key={`${x}${y}`} position={[x, y, (0.022 - c.standoff) / 2]} rotation={[Math.PI / 2, 0, 0]} material={steel}>
          <cylinderGeometry args={[c.pinRadius, c.pinRadius, c.standoff + 0.022, 12]} />
        </mesh>
      ))}
      <FrameDropShadow w={c.w} h={c.h} standoff={c.standoff} />
    </group>
  );
}
