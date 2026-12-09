'use client';

import { useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getStuccoFriezePBR } from '@/lib/createPBRMaterials';
import { WallWithOpenings } from '@/scene/architecture/WallWithOpenings';

export function Walls() {
  const { room, colors } = SCENE_CONFIG;
  const stuccoPBR = useMemo(() => getStuccoFriezePBR(5, 1), []);

  const {
    halfWidth,
    halfDepth,
    patioHalfWidth,
    patioHalfDepth,
    height,
    wingHeight,
    wallThickness: t,
  } = room;

  const wingSpanX = halfWidth - patioHalfWidth;
  const wingCenterX = patioHalfWidth + wingSpanX / 2;
  const patioSpanZ = patioHalfDepth * 2;
  const patioSpanX = patioHalfWidth * 2;
  const endHallDepth = halfDepth - patioHalfDepth;
  const endHallCenterZ = patioHalfDepth + endHallDepth / 2;

  const shared = {
    stuccoPBR,
    thickness: t,
  };

  return (
    <RigidBody type="fixed" friction={0} restitution={0}>
      {/* Floor-to-Ceiling Curtain-Wall Window Cutouts in West & East Gallery Wings */}
      <WallWithOpenings
        {...shared}
        position={[-halfWidth - t / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 0.14, top: 3.85 }]}
      />
      <WallWithOpenings
        {...shared}
        position={[halfWidth + t / 2, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 0.14, top: 3.85 }]}
      />

      {/* Wing End Walls */}
      {[-wingCenterX, wingCenterX].map((wx) =>
        [-patioHalfDepth - t / 2, patioHalfDepth + t / 2].map((wz) => (
          <WallWithOpenings
            {...shared}
            key={`${wx}-${wz}`}
            position={[wx, 0, wz]}
            span={wingSpanX + t}
            height={wingHeight}
            color={colors.wallWarmAccent}
            openings={[{ center: 0, width: 2.2, bottom: 0.14, top: 3.85 }]}
          />
        ))
      )}

      {/* South Moroccan Salon Walls with Glossy Zellige Dado & Wide Courtyard Serjems */}
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[0, 0, halfDepth + t / 2]}
        span={patioSpanX + t * 2}
        height={wingHeight}
        color={colors.wallWarmAccent}
        openings={[{ center: 0, width: 4.6, bottom: 1.22, top: 3.75 }]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[-patioHalfWidth - t / 2, 0, endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.5, bottom: 1.22, top: 3.75 }]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[patioHalfWidth + t / 2, 0, endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={wingHeight}
        color={colors.wall}
        openings={[{ center: 0, width: 2.5, bottom: 1.22, top: 3.75 }]}
      />

      {/* North Stair & Mezzanine Double-Height Curtain Walls */}
      <WallWithOpenings
        {...shared}
        position={[0, 0, -halfDepth - t / 2]}
        span={patioSpanX + t * 2}
        height={height}
        color={colors.wallWarmAccent}
        openings={[{ center: 1.2, width: 4.8, bottom: 3.2, top: 5.65 }]}
      />
      <WallWithOpenings
        {...shared}
        position={[-patioHalfWidth - t / 2, 0, -endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={height}
        color={colors.wall}
        openings={[{ center: 0, width: 2.4, bottom: 0.35, top: 5.5 }]}
      />
      <WallWithOpenings
        {...shared}
        position={[patioHalfWidth + t / 2, 0, -endHallCenterZ]}
        rotation={[0, Math.PI / 2, 0]}
        span={endHallDepth}
        height={height}
        color={colors.wall}
        openings={[{ center: 0, width: 2.2, bottom: 0.95, top: 2.3 }]}
      />

      {/* Interior Byout Partition Walls with Zellige Dado & Draped Pleated 7joub Portals */}
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[-patioHalfWidth, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={height}
        color={colors.wall}
        openings={[
          { center: -3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
          { center: 3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
        ]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[patioHalfWidth, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        span={patioSpanZ}
        height={height}
        color={colors.wall}
        openings={[
          { center: -3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
          { center: 3.2, width: 2.5, bottom: 0, top: 3.65, hijab: true },
        ]}
      />
      <WallWithOpenings
        {...shared}
        withZelligeDado
        position={[0, 0, patioHalfDepth]}
        span={patioSpanX}
        height={height}
        color={colors.wall}
        openings={[
          { center: 0, width: 6.8, bottom: 0, top: 3.9, hijab: true },
        ]}
      />
    </RigidBody>
  );
}
