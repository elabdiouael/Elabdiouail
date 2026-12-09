'use client';

import { forwardRef, useEffect, useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ABOUT_EXHIBIT } from '@/data/projects';
import { createPlaceholderTexture } from '@/lib/createPlaceholderTexture';

/**
 * Architectural presentation tablet: dark anodized bezel (accent glow on focus),
 * high-DPI typography canvas and a thin physical cover glass catching reflections.
 */
export const PortfolioTablet = forwardRef(function PortfolioTablet({ position, isFocused }, trimMaterialRef) {
  const { desk, colors, tablet } = SCENE_CONFIG;
  const maxAnisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());
  const screenW = desk.placardWidth - tablet.bezel * 2;
  const screenD = desk.placardDepth - tablet.bezel * 2;
  const topY = desk.placardHeight / 2;

  const texture = useMemo(
    () =>
      createPlaceholderTexture(
        {
          title: ABOUT_EXHIBIT.title,
          category: ABOUT_EXHIBIT.category,
          year: 'RESIDENCE & STUDIO',
          techStack: ['CURATOR DOSSIER', 'PRESS E TO CONNECT'],
          accentColor: ABOUT_EXHIBIT.accentColor,
          videoUrl: null,
        },
        { pixelScale: tablet.pixelScale, anisotropy: maxAnisotropy }
      ),
    [tablet.pixelScale, maxAnisotropy]
  );
  useEffect(() => () => texture?.dispose(), [texture]);

  return (
    <group position={position} rotation={[desk.placardTilt, 0, 0]}>
      <RoundedBox args={[desk.placardWidth, desk.placardHeight, desk.placardDepth]} radius={0.012} smoothness={3} castShadow>
        <meshStandardMaterial
          ref={trimMaterialRef}
          color={isFocused ? colors.accentBlue : tablet.bezelColor}
          emissive={colors.accentBlue}
          emissiveIntensity={0}
          metalness={tablet.bezelMetalness}
          roughness={tablet.bezelRoughness}
        />
      </RoundedBox>
      <mesh position={[0, topY + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[screenW, screenD]} />
        <meshStandardMaterial
          map={texture || null}
          color={tablet.screenTint}
          emissiveMap={texture || null}
          emissive="#ffffff"
          emissiveIntensity={tablet.screenGlow}
          roughness={0.6}
        />
      </mesh>
      <mesh position={[0, topY + tablet.glassGap, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[screenW + 0.008, screenD + 0.008]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={tablet.glassOpacity}
          roughness={0.03}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.02}
          envMapIntensity={tablet.glassEnvIntensity}
        />
      </mesh>
    </group>
  );
});
