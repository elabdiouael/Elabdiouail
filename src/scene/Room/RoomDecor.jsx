'use client';

import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getWoodPBR } from '@/lib/createPBRMaterials';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { ZelligeMaterial } from '@/scene/materials/ZelligeMaterial';

function BlossomPlinthNiche({ position, rotation = [0, 0, 0], oakPBR }) {
  const { floorLayers, props } = SCENE_CONFIG;

  return (
    <group position={[position[0], floorLayers.woodTopY, position[2]]} rotation={rotation}>
      <RoundedBox
        args={[1.55, 0.24, 0.56]}
        radius={0.02}
        smoothness={2}
        position={[0, 0.12, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={oakPBR.map || null}
          normalMap={oakPBR.normalMap || null}
          roughnessMap={oakPBR.roughnessMap || null}
          roughness={1.0}
        />
      </RoundedBox>

      <ArchvizModel slot="vaseAntique" height={props.nicheVaseHeight} position={[0.38, 0.24, 0]} />
      <ArchvizModel slot="plantSmall" height={props.nicheSmallPlantHeight} position={[-0.42, 0.24, 0.02]} rotation={[0, 0.6, 0]} />
    </group>
  );
}

function KitchenetteBreakfastBar({ position, oakPBR }) {
  const { floorLayers, props } = SCENE_CONFIG;
  return (
    <group position={[position[0], floorLayers.woodTopY, position[2]]}>
      {/* Glazed Moroccan Zellige Backsplash + Floating Oiled Walnut Shelves */}
      <mesh position={[0, 1.38, -1.05]} receiveShadow>
        <boxGeometry args={[3.4, 1.5, 0.04]} />
        <ZelligeMaterial repeat={[3.4 / 0.94, 1.5 / 0.94]} />
      </mesh>
      {[1.48, 1.96].map((sy) => (
        <mesh key={sy} position={[0, sy, -0.9]} castShadow>
          <boxGeometry args={[3.1, 0.05, 0.28]} />
          <meshStandardMaterial
            map={oakPBR.map || null}
            color="#684126"
            roughness={0.38}
          />
        </mesh>
      ))}

      {/* Real scanned shelf styling: jug, ceramic vase and a row of books */}
      <ArchvizModel slot="jug" height={props.jugHeight} position={[-1.05, 1.505, -0.9]} rotation={[0, 0.5, 0]} />
      <ArchvizModel slot="vaseCeramic" height={props.shelfVaseHeight} position={[0.95, 1.505, -0.9]} />
      <ArchvizModel slot="booksShort" height={props.shelfBooksHeight} position={[0.1, 1.985, -0.9]} />
      <ArchvizModel slot="brassVase" height={props.shelfBrassVaseHeight} position={[-0.9, 1.985, -0.9]} />

      {/* Waterfall Honed Limestone Island + Oiled Walnut Countertop */}
      <RoundedBox
        args={[3.2, 0.96, 0.78]}
        radius={0.025}
        smoothness={2}
        position={[0, 0.48, 0.2]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#ede5d8" roughness={0.48} />
      </RoundedBox>
      <mesh position={[0, 0.99, 0.24]} castShadow receiveShadow>
        <boxGeometry args={[3.32, 0.065, 0.92]} />
        <meshStandardMaterial
          map={oakPBR.map || null}
          normalMap={oakPBR.normalMap || null}
          color="#6e4629"
          roughness={0.34}
        />
      </mesh>

      {/* 3 Sculpted Walnut Barstools */}
      {[-0.95, 0, 0.95].map((sx) => (
        <group key={sx} position={[sx, 0, 0.92]}>
          <RoundedBox
            args={[0.42, 0.06, 0.36]}
            radius={0.024}
            smoothness={2}
            position={[0, 0.68, 0]}
            castShadow
          >
            <meshStandardMaterial color="#8d5b34" roughness={0.38} />
          </RoundedBox>
          {[
            [-0.15, -0.13],
            [0.15, -0.13],
            [-0.15, 0.13],
            [0.15, 0.13],
          ].map(([lx, lz], lIdx) => (
            <mesh key={lIdx} position={[lx, 0.33, lz]} castShadow>
              <cylinderGeometry args={[0.018, 0.014, 0.66, 10]} />
              <meshStandardMaterial color="#5c3a20" roughness={0.44} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export function RoomDecor() {
  const { props, floorLayers } = SCENE_CONFIG;
  const oakPBR = useMemo(() => getWoodPBR(2, 2, false), []);

  return (
    <group>
      <RigidBody type="fixed" colliders={false} friction={0.1}>
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[-4.85, 0.7, 4.95]} />
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[4.85, 0.7, 4.95]} />
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[-4.85, 0.7, -4.95]} />
        <CuboidCollider args={[0.32, 0.7, 0.32]} position={[4.85, 0.7, -4.95]} />
        <CuboidCollider args={[1.65, 0.52, 0.75]} position={[2.3, 0.52, -10.5]} />
        <CuboidCollider args={[0.32, 0.25, 0.78]} position={[-6.05, 0.25, 0]} />
        <CuboidCollider args={[0.32, 0.25, 0.78]} position={[6.05, 0.25, 0]} />
      </RigidBody>

      {/* Real scanned potted plants (Poly Haven) grounded on the oak */}
      {props.hallPlants.map((pl) => (
        <ArchvizModel key={pl.pos.join()} slot={pl.slot} height={pl.height} position={[pl.pos[0], floorLayers.woodTopY, pl.pos[1]]} rotation={[0, pl.yaw, 0]} />
      ))}

      {/* Warm Oak Plinths with Sculpted Ceramic Blossom Vessels */}
      <BlossomPlinthNiche
        position={[-6.05, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        oakPBR={oakPBR}
      />
      <BlossomPlinthNiche
        position={[6.05, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        oakPBR={oakPBR}
      />

      {/* Open Glazed Zellige Kitchenette / Mint-Tea Breakfast Bar Under Mezzanine */}
      <KitchenetteBreakfastBar
        position={[2.3, 0, -10.75]}
        oakPBR={oakPBR}
      />
    </group>
  );
}
