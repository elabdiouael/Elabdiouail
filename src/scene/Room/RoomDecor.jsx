'use client';

import { useEffect, useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getWoodPBR,
  getZelligePBR,
} from '@/lib/createPBRMaterials';
import {
  createBotanicalLeafGeometry,
  createCeramicVaseGeometry,
} from '@/lib/createSculptedGeometries';

const BOTANICAL_LEAVES = [
  { yaw: 0.0, stemH: 0.62, tilt: 0.34, scale: 1.05, color: '#3b572d' },
  { yaw: 0.88, stemH: 0.78, tilt: 0.25, scale: 1.15, color: '#456436' },
  { yaw: 1.78, stemH: 0.56, tilt: 0.42, scale: 0.95, color: '#344f27' },
  { yaw: 2.65, stemH: 0.86, tilt: 0.2, scale: 1.2, color: '#4d6e3d' },
  { yaw: 3.55, stemH: 0.66, tilt: 0.36, scale: 1.0, color: '#3c582e' },
  { yaw: 4.42, stemH: 0.82, tilt: 0.28, scale: 1.12, color: '#496a39' },
  { yaw: 5.3, stemH: 0.58, tilt: 0.44, scale: 0.92, color: '#38522b' },
  { yaw: 0.45, stemH: 0.96, tilt: 0.14, scale: 0.98, color: '#537642' },
  { yaw: 2.25, stemH: 0.92, tilt: 0.18, scale: 0.95, color: '#4c6d3b' },
  { yaw: 4.05, stemH: 0.94, tilt: 0.16, scale: 0.96, color: '#50723f' },
];

function SculptedIndoorPlant({ position, scale = 1, leafGeo }) {
  const { floorLayers } = SCENE_CONFIG;
  return (
    <group position={[position[0], floorLayers.stoneTopY, position[2]]} scale={scale}>
      {/* Walnut Ring Stand */}
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.23, 0.24, 0.22, 20]} />
        <meshStandardMaterial color="#583720" roughness={0.44} />
      </mesh>
      {/* Textured Matte Terracotta / Charcoal Ceramic Planter */}
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.27, 0.21, 0.46, 22]} />
        <meshStandardMaterial color="#36322f" roughness={0.72} />
      </mesh>
      {/* Dark Organic Potting Soil Disk */}
      <mesh position={[0, 0.635, 0]} receiveShadow>
        <cylinderGeometry args={[0.25, 0.25, 0.03, 20]} />
        <meshStandardMaterial color="#261c15" roughness={0.96} />
      </mesh>

      {/* Multi-Tier Curved Arched Botanical Foliage with Central Midribs */}
      {BOTANICAL_LEAVES.map((leaf, idx) => (
        <group key={idx} position={[0, 0.63, 0]} rotation={[0, leaf.yaw, 0]}>
          <mesh
            position={[0, leaf.stemH * 0.48, leaf.stemH * 0.16]}
            rotation={[leaf.tilt, 0, 0]}
            castShadow
          >
            <cylinderGeometry args={[0.008, 0.014, leaf.stemH, 8]} />
            <meshStandardMaterial color="#3c542d" roughness={0.72} />
          </mesh>
          <mesh
            geometry={leafGeo}
            position={[0, leaf.stemH * 0.9, leaf.stemH * 0.3]}
            rotation={[leaf.tilt * 0.6, 0, 0]}
            scale={leaf.scale}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color={leaf.color}
              roughness={0.48}
              clearcoat={0.28}
              clearcoatRoughness={0.45}
              side={2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BlossomPlinthNiche({ position, rotation = [0, 0, 0], oakPBR, vaseGeo }) {
  const { floorLayers } = SCENE_CONFIG;
  const blossoms = [
    [0, 0.4, 0],
    [0.065, 0.38, 0.035],
    [-0.06, 0.39, -0.03],
    [0.035, 0.43, -0.055],
    [-0.045, 0.41, 0.055],
  ];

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

      <group position={[0.32, 0.24, 0]}>
        <mesh geometry={vaseGeo} scale={0.85} castShadow>
          <meshPhysicalMaterial
            color="#292421"
            roughness={0.22}
            clearcoat={0.8}
            clearcoatRoughness={0.18}
          />
        </mesh>
        {blossoms.map(([px, py, pz], idx) => (
          <mesh key={idx} position={[px, py, pz]}>
            <dodecahedronGeometry args={[0.048, 1]} />
            <meshStandardMaterial color="#faf6eb" roughness={0.72} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function KitchenetteBreakfastBar({ position, oakPBR, zelligePBR }) {
  const { floorLayers } = SCENE_CONFIG;
  return (
    <group position={[position[0], floorLayers.woodTopY, position[2]]}>
      {/* Glazed Moroccan Zellige Backsplash + Floating Oiled Walnut Shelves */}
      <mesh position={[0, 1.38, -1.05]} receiveShadow>
        <boxGeometry args={[3.4, 1.5, 0.04]} />
        <meshPhysicalMaterial
          map={zelligePBR.map || null}
          normalMap={zelligePBR.normalMap || null}
          normalScale={[0.85, 0.85]}
          roughnessMap={zelligePBR.roughnessMap || null}
          roughness={0.22}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
        />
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
  const oakPBR = useMemo(() => getWoodPBR(2, 2, false), []);
  const zelligePBR = useMemo(() => getZelligePBR(3.5, 1.5), []);
  const leafGeo = useMemo(() => createBotanicalLeafGeometry(0.56, 0.22, 0.16), []);
  const vaseGeo = useMemo(() => createCeramicVaseGeometry(), []);

  useEffect(() => {
    return () => {
      leafGeo.dispose();
      vaseGeo.dispose();
    };
  }, [leafGeo, vaseGeo]);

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

      {/* Sculpted Botanical Fiddle-Leaf / Bird of Paradise Plants in Dark Ceramic Planters */}
      <SculptedIndoorPlant position={[-4.85, 0, 4.95]} scale={1.08} leafGeo={leafGeo} />
      <SculptedIndoorPlant position={[4.85, 0, 4.95]} scale={1.08} leafGeo={leafGeo} />
      <SculptedIndoorPlant position={[-4.85, 0, -4.95]} scale={1.12} leafGeo={leafGeo} />
      <SculptedIndoorPlant position={[4.85, 0, -4.95]} scale={1.04} leafGeo={leafGeo} />

      {/* Warm Oak Plinths with Sculpted Ceramic Blossom Vessels */}
      <BlossomPlinthNiche
        position={[-6.05, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        oakPBR={oakPBR}
        vaseGeo={vaseGeo}
      />
      <BlossomPlinthNiche
        position={[6.05, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
        oakPBR={oakPBR}
        vaseGeo={vaseGeo}
      />

      {/* Open Glazed Zellige Kitchenette / Mint-Tea Breakfast Bar Under Mezzanine */}
      <KitchenetteBreakfastBar
        position={[2.3, 0, -10.75]}
        oakPBR={oakPBR}
        zelligePBR={zelligePBR}
      />
    </group>
  );
}
