'use client';

import { useEffect, useMemo } from 'react';
import { SCENE_CONFIG } from '@/config/scene.config';
import { createDrapedCurtainGeometry } from '@/lib/createSculptedGeometries';
import { CurtainLinenMaterial } from '@/scene/materials/CurtainLinenMaterial';

/** Carved stucco architrave + wrought-iron rod + pleated linen portières for a doorway (7joub). */
export function DrapedPortalCurtains({ center, top, width, thickness, stuccoPBR }) {
  const { colors, materials } = SCENE_CONFIG;
  const curtainW = Math.min(0.86, width * 0.24);
  const curtainH = top - 0.14;

  const leftGeo = useMemo(
    () => createDrapedCurtainGeometry(curtainW, curtainH, 6, -1),
    [curtainW, curtainH]
  );
  const rightGeo = useMemo(
    () => createDrapedCurtainGeometry(curtainW, curtainH, 6, 1),
    [curtainW, curtainH]
  );

  useEffect(() => {
    return () => {
      leftGeo.dispose();
      rightGeo.dispose();
    };
  }, [leftGeo, rightGeo]);

  return (
    <group>
      {/* Carved Moroccan Gebs Stucco Architrave & Cedar Crown Molding */}
      <mesh position={[center, top - 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.18, 0.3, thickness + 0.08]} />
        <meshStandardMaterial
          map={stuccoPBR.map || null}
          normalMap={stuccoPBR.normalMap || null}
          normalScale={[0.9, 0.9]}
          roughness={0.76}
        />
      </mesh>

      {/* Wrought-Iron Portière Curtain Rod with Turned Finials */}
      <mesh
        position={[center, top - 0.08, thickness / 2 + 0.07]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.014, 0.014, width + 0.36, 12]} />
        <meshStandardMaterial
          color={colors.wroughtIron}
          metalness={materials.ironMetalness}
          roughness={materials.ironRoughness}
        />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={`finial-${side}`}
          position={[center + side * (width / 2 + 0.2), top - 0.08, thickness / 2 + 0.07]}
        >
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color={colors.brass} metalness={0.86} roughness={0.24} />
        </mesh>
      ))}

      {/* Draped Sinusoidal Pleated Linen Portières (replaces PVC pipes!) */}
      <mesh
        geometry={leftGeo}
        position={[center - width / 2 + curtainW * 0.48, curtainH / 2 + 0.02, thickness / 2 + 0.055]}
        castShadow
        receiveShadow
      >
        <CurtainLinenMaterial />
      </mesh>
      <mesh
        geometry={rightGeo}
        position={[center + width / 2 - curtainW * 0.48, curtainH / 2 + 0.02, thickness / 2 + 0.055]}
        castShadow
        receiveShadow
      >
        <CurtainLinenMaterial />
      </mesh>

      {/* Delicate Brass Tie-Back Holdbacks */}
      {[-1, 1].map((side) => (
        <mesh
          key={`tie-${side}`}
          position={[center + side * (width / 2 - 0.1), curtainH * 0.38, thickness / 2 + 0.07]}
          rotation={[Math.PI / 2, 0, side * 0.22]}
        >
          <torusGeometry args={[0.14, 0.012, 10, 22, Math.PI * 1.15]} />
          <meshStandardMaterial color={colors.brass} metalness={0.85} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

