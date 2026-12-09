'use client';

import { useEffect, useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getKilimPBR } from '@/lib/createPBRMaterials';
import { createFloorPoufGeometry, createPlushCushionGeometry } from '@/lib/createSculptedGeometries';
import { CoffeeTableSet } from '@/scene/props/CoffeeTableSet';
import { CornerConsoleLamp } from '@/scene/props/CornerConsoleLamp';
import { MAIN_BENCH_PILLOWS, SIDE_BENCH_PILLOWS } from '@/scene/props/salonPillowLayout';
import { SedariBanquette } from '@/scene/props/SedariBanquette';

const CONSOLE_POSITIONS = [-4.95, 4.95];

export function MoroccanSalon() {
  const { salon, colors, floorLayers } = SCENE_CONFIG;
  const kilimPBR = useMemo(() => getKilimPBR(), []);

  const cushionGeos = useMemo(
    () => [
      createPlushCushionGeometry(0.56, 0.48, 0.19, 1), // Large square back cushion
      createPlushCushionGeometry(0.46, 0.42, 0.17, 2), // Medium throw pillow
      createPlushCushionGeometry(0.58, 0.34, 0.16, 3), // Lumbar bolster cushion
      createPlushCushionGeometry(0.44, 0.44, 0.17, 4), // Kilim accent pillow
    ],
    []
  );

  const poufGeo = useMemo(() => createFloorPoufGeometry(0.76, 0.34, 0.76), []);

  useEffect(() => {
    return () => {
      cushionGeos.forEach((g) => g.dispose());
      poufGeo.dispose();
    };
  }, [cushionGeos, poufGeo]);

  const [tw, th, td] = salon.tableSize;
  const rugSurfaceY = floorLayers.rugBaseY + floorLayers.rugThickness;

  return (
    <group>
      {/* Clean Lightweight Physics Colliders */}
      <RigidBody type="fixed" colliders={false} friction={0.1} restitution={0}>
        <CuboidCollider args={[4.3, 0.45, 0.53]} position={[0, 0.45, 11.42]} />
        <CuboidCollider args={[0.53, 0.45, 1.95]} position={[-5.02, 0.45, 8.85]} />
        <CuboidCollider args={[0.53, 0.45, 1.95]} position={[5.02, 0.45, 8.85]} />
        <CuboidCollider args={[0.5, 0.36, 0.5]} position={[-4.95, 0.36, 11.38]} />
        <CuboidCollider args={[0.5, 0.36, 0.5]} position={[4.95, 0.36, 11.38]} />
        <CuboidCollider args={[tw / 2, th / 2, td / 2]} position={[0, th / 2, 9.2]} />
      </RigidBody>

      {/* U-Shaped Sculpted Contemporary Moroccan Sedari */}
      <SedariBanquette
        position={[0, 0, 11.42]}
        rotation={[0, Math.PI, 0]}
        length={8.6}
        kilimPBR={kilimPBR}
        cushionGeos={cushionGeos}
        pillowLayout={MAIN_BENCH_PILLOWS}
        glbPillows={salon.mainBenchGlbPillows}
      />
      <SedariBanquette
        position={[-5.02, 0, 8.85]}
        rotation={[0, Math.PI / 2, 0]}
        length={3.9}
        kilimPBR={kilimPBR}
        cushionGeos={cushionGeos}
        pillowLayout={SIDE_BENCH_PILLOWS}
      />
      <SedariBanquette
        position={[5.02, 0, 8.85]}
        rotation={[0, -Math.PI / 2, 0]}
        length={3.9}
        kilimPBR={kilimPBR}
        cushionGeos={cushionGeos}
        pillowLayout={SIDE_BENCH_PILLOWS}
      />

      {CONSOLE_POSITIONS.map((cx) => (
        <CornerConsoleLamp key={cx} side={Math.sign(cx)} position={[cx, floorLayers.woodTopY, salon.consoleZ]} />
      ))}

      {/* Sculpted Woven Kilim Floor Pouf Resting Flat on Rug Surface */}
      <mesh geometry={poufGeo} position={[-2.15, rugSurfaceY + 0.165, 7.68]} rotation={[0, 0.42, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial map={kilimPBR.map || null} roughness={0.9} sheen={0.7} sheenRoughness={0.65} />
      </mesh>

      <CoffeeTableSet position={[0, rugSurfaceY, salon.tableZ]} />
    </group>
  );
}
