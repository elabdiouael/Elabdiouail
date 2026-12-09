'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { PROFILE } from '@/data/cv';
import { CV_HEADER_EXHIBIT } from '@/data/exhibitRegistry';
import { drawCvCta, drawCvHeader } from '@/scene/exhibits/drawCvPanels';
import { FrameDropShadow } from '@/scene/exhibits/FrameDropShadow';
import { useCanvasTexture } from '@/scene/exhibits/useCanvasTexture';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';
import { getSoftRectGlowTexture } from '@/scene/lighting/lightTextures';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { getSteelMaterial } from '@/scene/materials/sharedMaterials';

/**
 * CV feature wall: a honed dark-stone panel floating 2 cm off the wall with a warm
 * concealed perimeter halo, carrying the biography signage 3 cm proud on brushed
 * pins and a brushed-metal "[E] Open CV · Download PDF" plaque.
 * Group origin = signage plane (wall + `standoff`).
 */
export function CvHeaderWall() {
  const { cvHeader: c, colors } = SCENE_CONFIG;
  const p = c.panel;
  const data = useMemo(() => ({ profile: PROFILE, accent: colors.accentBlue }), [colors.accentBlue]);
  const texture = useCanvasTexture(drawCvHeader, c.canvasWidth, Math.round((c.canvasWidth * c.h) / c.w), data);
  const cta = useCanvasTexture(drawCvCta, c.cta.canvasWidth, Math.round((c.cta.canvasWidth * c.cta.h) / c.cta.w), data);
  const ref = useFocusRegistration(CV_HEADER_EXHIBIT.id);
  const steel = getSteelMaterial();
  const signGap = c.standoff - p.wallGap - p.depth; // signage → stone face
  const pins = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => [sx * (c.w / 2 - 0.08), sy * (c.h / 2 - 0.08)]);
  const panelW = c.w + p.pad * 2;
  const panelH = c.h + p.pad + p.padBottom;
  const panelY = (p.pad - p.padBottom) / 2;

  return (
    <group position={CV_HEADER_EXHIBIT.position} rotation={CV_HEADER_EXHIBIT.rotation}>
      <mesh position={[0, panelY, -c.standoff + 0.003]} renderOrder={1} raycast={() => null}>
        <planeGeometry args={[(panelW + p.halo.spread) / 0.64, (panelH + p.halo.spread) / 0.64]} />
        <meshBasicMaterial color={p.halo.color} map={getSoftRectGlowTexture(128)} transparent opacity={p.halo.opacity}
          blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh name="shell_cv_feature_panel" userData={{ bakeGroup: 'architecture_accents' }}
        position={[0, panelY, -signGap - p.depth / 2]} castShadow receiveShadow>
        <boxGeometry args={[panelW, panelH, p.depth]} />
        <SurfaceMaterial finish="stone" color={p.color} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0, 0.006]} castShadow receiveShadow>
        <boxGeometry args={[c.w, c.h, 0.012]} />
        <meshStandardMaterial color="#f2f0eb" roughness={0.6} />
      </mesh>
      <mesh ref={ref} position={[0, 0, 0.0125]}>
        <planeGeometry args={[c.w, c.h]} />
        <meshStandardMaterial map={texture} roughness={0.55} />
      </mesh>
      {pins.map(([x, y]) => (
        <mesh key={`${x}${y}`} position={[x, y, -signGap / 2]} rotation={[Math.PI / 2, 0, 0]} material={steel}>
          <cylinderGeometry args={[c.pinRadius, c.pinRadius, signGap, 12]} />
        </mesh>
      ))}
      <FrameDropShadow w={c.w} h={c.h} standoff={signGap} />
      <group position={[-c.w / 2 + c.cta.w / 2, c.cta.y, -signGap + 0.004]}>
        <mesh material={steel}>
          <boxGeometry args={[c.cta.w + 0.02, c.cta.h + 0.02, 0.008]} />
        </mesh>
        <mesh position={[0, 0, 0.0045]}>
          <planeGeometry args={[c.cta.w, c.cta.h]} />
          <meshStandardMaterial map={cta} metalness={0.5} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}
