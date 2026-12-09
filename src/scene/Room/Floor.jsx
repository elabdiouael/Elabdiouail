'use client';

import { useEffect, useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getRugPBR,
  getTravertinePBR,
  getWoodPBR,
  getZelligePBR,
} from '@/lib/createPBRMaterials';
import { createBeveledRugGeometry } from '@/lib/createSculptedGeometries';

export function Floor() {
  const { room, skylight, salon, floorLayers, colors } = SCENE_CONFIG;

  const oakPBR = useMemo(() => getWoodPBR(7, 11, false), []);
  const travertinePBR = useMemo(() => getTravertinePBR(5, 5), []);
  const zelligePBR = useMemo(() => getZelligePBR(10, 0.5), []);
  const rugPBR = useMemo(() => getRugPBR(), []);

  const rugGeometry = useMemo(
    () =>
      createBeveledRugGeometry(
        salon.rugSize[0],
        salon.rugSize[1],
        floorLayers.rugThickness
      ),
    [salon.rugSize, floorLayers.rugThickness]
  );

  useEffect(() => {
    return () => {
      rugGeometry.dispose();
    };
  }, [rugGeometry]);

  const totalWidth = room.width + room.wallThickness * 2;
  const totalDepth = room.depth + room.wallThickness * 2;
  const {
    woodThickness,
    woodTopY,
    stoneThickness,
    stoneTopY,
    zelligeThickness,
    rugThickness,
    rugBaseY,
  } = floorLayers;

  const stoneW = 9.2;
  const stoneD = 10.0;
  const stoneZ = -0.4;
  const brassTrimW = 0.045;
  const inlayStrip = 0.24;

  // Tasseled rug fringes along both short (left/right) ends of the 7.4 x 4.3 rug
  const fringePositions = useMemo(() => {
    const count = 36;
    const step = (salon.rugSize[1] - 0.16) / (count - 1);
    return Array.from({ length: count }, (_, i) => -(salon.rugSize[1] - 0.16) / 2 + i * step);
  }, [salon.rugSize]);

  return (
    <group>
      {/* 1. Explicit Structural Subfloor Collider (top strictly at y = +0.016 matching oak finish) */}
      <RigidBody type="fixed" colliders={false} friction={1.0} restitution={0}>
        <CuboidCollider
          args={[totalWidth / 2, room.floorThickness / 2, totalDepth / 2]}
          position={[0, woodTopY - room.floorThickness / 2, 0]}
        />
      </RigidBody>

      {/* 2. Continuous Wide-Plank Hardwood Floor (y = 0.000 to +0.016, ZERO overlap with exterior) */}
      <mesh position={[0, woodThickness / 2, 0]} receiveShadow>
        <boxGeometry args={[totalWidth - 0.04, woodThickness, totalDepth - 0.04]} />
        <meshStandardMaterial
          map={oakPBR.map || null}
          normalMap={oakPBR.normalMap || null}
          normalScale={[0.55, 0.55]}
          roughnessMap={oakPBR.roughnessMap || null}
          roughness={1.0}
          metalness={0.04}
        />
      </mesh>

      {/* 3. Raised Honed Cream Travertine Gallery Slab (y = 0.000 to +0.020, clean 4mm step above oak) */}
      <mesh position={[0, stoneThickness / 2, stoneZ]} receiveShadow>
        <boxGeometry args={[stoneW, stoneThickness, stoneD]} />
        <meshStandardMaterial
          map={travertinePBR.map || null}
          normalMap={travertinePBR.normalMap || null}
          normalScale={[0.5, 0.5]}
          roughnessMap={travertinePBR.roughnessMap || null}
          color="#e0d3be"
          roughness={1.0}
          metalness={0.03}
        />
      </mesh>

      {/* Non-overlapping Brushed Brass Threshold Molding Framing Stone-to-Wood Transition */}
      <group position={[0, stoneTopY / 2 + 0.001, stoneZ]}>
        <mesh position={[0, 0, stoneD / 2 + brassTrimW / 2]} receiveShadow>
          <boxGeometry args={[stoneW + brassTrimW * 2, stoneTopY + 0.002, brassTrimW]} />
          <meshStandardMaterial color={colors.brass} metalness={0.86} roughness={0.26} />
        </mesh>
        <mesh position={[0, 0, -stoneD / 2 - brassTrimW / 2]} receiveShadow>
          <boxGeometry args={[stoneW + brassTrimW * 2, stoneTopY + 0.002, brassTrimW]} />
          <meshStandardMaterial color={colors.brass} metalness={0.86} roughness={0.26} />
        </mesh>
        <mesh position={[-stoneW / 2 - brassTrimW / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[brassTrimW, stoneTopY + 0.002, stoneD]} />
          <meshStandardMaterial color={colors.brass} metalness={0.86} roughness={0.26} />
        </mesh>
        <mesh position={[stoneW / 2 + brassTrimW / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[brassTrimW, stoneTopY + 0.002, stoneD]} />
          <meshStandardMaterial color={colors.brass} metalness={0.86} roughness={0.26} />
        </mesh>
      </group>

      {/* 4. Glazed Hand-Cut Moroccan Zellige Courtyard Border Ribbon (sits cleanly above limestone) */}
      <group position={[0, stoneTopY + zelligeThickness / 2, 0]}>
        <mesh position={[-skylight.width / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[inlayStrip, zelligeThickness, skylight.depth]} />
          <meshPhysicalMaterial
            map={zelligePBR.map || null}
            normalMap={zelligePBR.normalMap || null}
            normalScale={[0.8, 0.8]}
            roughnessMap={zelligePBR.roughnessMap || null}
            roughness={0.22}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
          />
        </mesh>
        <mesh position={[skylight.width / 2, 0, 0]} receiveShadow>
          <boxGeometry args={[inlayStrip, zelligeThickness, skylight.depth]} />
          <meshPhysicalMaterial
            map={zelligePBR.map || null}
            normalMap={zelligePBR.normalMap || null}
            normalScale={[0.8, 0.8]}
            roughnessMap={zelligePBR.roughnessMap || null}
            roughness={0.22}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
          />
        </mesh>
        <mesh position={[0, 0, -skylight.depth / 2]} receiveShadow>
          <boxGeometry args={[skylight.width - inlayStrip, zelligeThickness, inlayStrip]} />
          <meshPhysicalMaterial
            map={zelligePBR.map || null}
            normalMap={zelligePBR.normalMap || null}
            normalScale={[0.8, 0.8]}
            roughnessMap={zelligePBR.roughnessMap || null}
            roughness={0.22}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
          />
        </mesh>
        <mesh position={[0, 0, skylight.depth / 2]} receiveShadow>
          <boxGeometry args={[skylight.width - inlayStrip, zelligeThickness, inlayStrip]} />
          <meshPhysicalMaterial
            map={zelligePBR.map || null}
            normalMap={zelligePBR.normalMap || null}
            normalScale={[0.8, 0.8]}
            roughnessMap={zelligePBR.roughnessMap || null}
            roughness={0.22}
            clearcoat={0.9}
            clearcoatRoughness={0.12}
          />
        </mesh>
      </group>

      {/* 5. Single-Piece Heirloom Moroccan Medallion Wool Rug (0..1 UV beveled slab + wool fringes) */}
      <group position={[0, rugBaseY, salon.centerZ + 0.18]}>
        <mesh
          geometry={rugGeometry}
          position={[0, rugThickness / 2, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={rugPBR.map || null}
            normalMap={rugPBR.normalMap || null}
            normalScale={[0.65, 0.65]}
            roughness={0.94}
            metalness={0.0}
          />
        </mesh>

        {/* Hand-Knotted Ivory Cotton Tassel Fringes on Both Short Ends */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * (salon.rugSize[0] / 2 + 0.055), 0.005, 0]}>
            {fringePositions.map((fz, idx) => (
              <mesh key={idx} position={[0, 0, fz]} receiveShadow>
                <boxGeometry args={[0.11, 0.006, 0.022]} />
                <meshStandardMaterial color="#e5dac6" roughness={0.95} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Invisible elevation anchor comment: oak top = woodTopY */}
      <group position={[0, woodTopY, 0]} />
    </group>
  );
}
