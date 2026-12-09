'use client';

import { useEffect, useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { createDrapedCurtainGeometry } from '@/lib/createSculptedGeometries';
import { CurtainLinenMaterial } from '@/scene/materials/CurtainLinenMaterial';

/**
 * Satin charcoal wrought-iron window: frame, mullions (thick enough to stay
 * clean under SMAA), physical glass pane, iron rod + pleated linen drapes.
 */
export function ArchitecturalWindow({
  position,
  rotation = [0, 0, 0],
  width,
  height,
  drapes = true,
  bronzeMat,
  glassMat,
}) {
  const { room, colors, windows } = SCENE_CONFIG;
  const frameDepth = room.wallThickness + windows.frameExtraDepth;
  const bar = windows.frameBar;
  const mullion = windows.mullion;

  const drapeGeo = useMemo(
    () => (drapes ? createDrapedCurtainGeometry(0.46, height + 0.34, 5, 0) : null),
    [drapes, height]
  );

  useEffect(() => {
    return () => {
      if (drapeGeo) drapeGeo.dispose();
    };
  }, [drapeGeo]);

  return (
    <group position={position} rotation={rotation}>
      {/* Charcoal-Bronze Wrought-Iron Frame with Realistic Specular Edge Highlights */}
      <mesh position={[0, height / 2 - bar / 2, 0]} material={bronzeMat} castShadow>
        <boxGeometry args={[width, bar, frameDepth]} />
      </mesh>
      <mesh position={[0, -height / 2 + bar / 2, 0]} material={bronzeMat} castShadow>
        <boxGeometry args={[width, bar + 0.015, frameDepth + 0.04]} />
      </mesh>
      <mesh position={[-width / 2 + bar / 2, 0, 0]} material={bronzeMat} castShadow>
        <boxGeometry args={[bar, height, frameDepth]} />
      </mesh>
      <mesh position={[width / 2 - bar / 2, 0, 0]} material={bronzeMat} castShadow>
        <boxGeometry args={[bar, height, frameDepth]} />
      </mesh>

      {/* Architectural Mullions & Transom (Thick enough to stay razor-clean with SMAA) */}
      <mesh material={bronzeMat} castShadow>
        <boxGeometry args={[mullion, height - bar * 2, 0.065]} />
      </mesh>
      <mesh position={[0, height * 0.14, 0]} material={bronzeMat} castShadow>
        <boxGeometry args={[width - bar * 2, mullion, 0.065]} />
      </mesh>
      {width > 3.2 &&
        [-width * 0.25, width * 0.25].map((mx) => (
          <mesh key={mx} position={[mx, 0, 0]} material={bronzeMat} castShadow>
            <boxGeometry args={[mullion, height - bar * 2, 0.065]} />
          </mesh>
        ))}

      {/* Physical Specular Window Glass (ior 1.5, sky & interior reflections) */}
      <RigidBody type="fixed" friction={0}>
        <mesh material={glassMat}>
          <boxGeometry args={[width - bar * 2, height - bar * 2, 0.02]} />
        </mesh>
      </RigidBody>

      {/* Wrought-Iron Curtain Rod + Draped Pleated Linen Curtains */}
      {drapes && drapeGeo && (
        <group position={[0, 0, frameDepth / 2 + 0.065]}>
          <mesh position={[0, height / 2 + 0.14, 0]} rotation={[0, 0, Math.PI / 2]} material={bronzeMat}>
            <cylinderGeometry args={[0.013, 0.013, width + 0.88, 12]} />
          </mesh>
          {[-1, 1].map((side) => (
            <group key={side}>
              <mesh position={[side * (width / 2 + 0.46), height / 2 + 0.14, 0]}>
                <sphereGeometry args={[0.026, 12, 12]} />
                <meshStandardMaterial color={colors.brass} metalness={0.86} roughness={0.22} />
              </mesh>
              <mesh
                geometry={drapeGeo}
                position={[side * (width / 2 + 0.18), -0.02, 0]}
                castShadow
                receiveShadow
              >
                <CurtainLinenMaterial repeat={[1, 3]} />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  );
}

