'use client';

import { useEffect, useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getFabricPBR,
  getKilimPBR,
  getWoodPBR,
} from '@/lib/createPBRMaterials';
import {
  createFloorPoufGeometry,
  createPlushCushionGeometry,
} from '@/lib/createSculptedGeometries';

function createTeapotBodyGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.052, 0.0),
    new THREE.Vector2(0.058, 0.015),
    new THREE.Vector2(0.095, 0.075),
    new THREE.Vector2(0.092, 0.135),
    new THREE.Vector2(0.058, 0.18),
    new THREE.Vector2(0.052, 0.21),
    new THREE.Vector2(0.02, 0.255),
    new THREE.Vector2(0.012, 0.275),
    new THREE.Vector2(0.0, 0.28),
  ];
  return new THREE.LatheGeometry(pts, 24);
}

function SedariBanquette({
  position,
  rotation = [0, 0, 0],
  length,
  fabricPBR,
  kilimPBR,
  cedarPBR,
  cushionGeos,
  pillowLayout,
}) {
  const { salon, colors, floorLayers } = SCENE_CONFIG;
  const depth = salon.benchDepth;
  const baseH = 0.16;
  const matH = 0.26;

  const seatSegments = Math.max(2, Math.round(length / 1.48));
  const segW = (length - 0.06) / seatSegments;

  return (
    <group position={[position[0], floorLayers.woodTopY, position[2]]} rotation={rotation}>
      {/* Recessed Dark Shadow Plinth for Grounded Heavy Contact */}
      <mesh position={[0, 0.03, -0.04]} receiveShadow>
        <boxGeometry args={[length - 0.14, 0.06, depth - 0.14]} />
        <meshStandardMaterial color="#1f150e" roughness={0.78} />
      </mesh>

      {/* Oiled Cedar Sedari Frame Base with Brushed Brass Fillet */}
      <mesh position={[0, 0.06 + (baseH - 0.04) / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[length, baseH - 0.04, depth]} />
        <meshStandardMaterial
          map={cedarPBR.map || null}
          normalMap={cedarPBR.normalMap || null}
          normalScale={[0.5, 0.5]}
          roughnessMap={cedarPBR.roughnessMap || null}
          roughness={1.0}
        />
      </mesh>
      <mesh position={[0, baseH - 0.015, depth / 2 + 0.005]}>
        <boxGeometry args={[length - 0.08, 0.016, 0.01]} />
        <meshStandardMaterial color={colors.brass} metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Upholstered Linen Backrest Frame */}
      <RoundedBox
        args={[length, 0.56, 0.15]}
        radius={0.04}
        smoothness={2}
        position={[0, baseH + 0.28, -depth / 2 + 0.075]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={fabricPBR.map || null}
          normalMap={fabricPBR.normalMap || null}
          normalScale={[0.5, 0.5]}
          color="#e8dfd0"
          roughness={0.86}
          sheen={0.75}
          sheenRoughness={0.62}
          sheenColor="#fffdf7"
        />
      </RoundedBox>

      {/* Segmented Plush Bouclé Seat Mattresses with Soft Beveled Seams */}
      {Array.from({ length: seatSegments }, (_, idx) => {
        const sx = -((seatSegments - 1) * segW) / 2 + idx * segW;
        return (
          <RoundedBox
            key={idx}
            args={[segW - 0.02, matH, depth - 0.1]}
            radius={0.055}
            smoothness={2}
            position={[sx, baseH + matH / 2, 0.04]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              map={fabricPBR.map || null}
              normalMap={fabricPBR.normalMap || null}
              normalScale={[0.55, 0.55]}
              color="#ece4d6"
              roughness={0.84}
              sheen={0.82}
              sheenRoughness={0.58}
              sheenColor="#ffffff"
            />
          </RoundedBox>
        );
      })}

      {/* Sculpted Pinched-Corner Plush Throw Pillows (Naturally Slumped & Layered!) */}
      {pillowLayout.map((p, idx) => (
        <mesh
          key={idx}
          geometry={cushionGeos[p.geoIdx]}
          position={[p.x, baseH + matH + p.yOffset, -depth / 2 + p.zOffset]}
          rotation={[p.tiltX, p.yaw, p.roll]}
          receiveShadow
        >
          <meshPhysicalMaterial
            map={p.kilim ? kilimPBR.map : fabricPBR.map || null}
            normalMap={p.kilim ? kilimPBR.normalMap : fabricPBR.normalMap || null}
            normalScale={[0.6, 0.6]}
            color={p.color}
            roughness={p.velvet ? 0.72 : 0.86}
            sheen={p.velvet ? 0.95 : 0.78}
            sheenRoughness={p.velvet ? 0.45 : 0.62}
            sheenColor={p.sheenColor || '#ffffff'}
          />
        </mesh>
      ))}
    </group>
  );
}

export function MoroccanSalon() {
  const { salon, colors, floorLayers } = SCENE_CONFIG;
  const cedarPBR = useMemo(() => getWoodPBR(2, 2, true), []);
  const walnutSlabPBR = useMemo(() => getWoodPBR(0.28, 1.0, true), []);
  const fabricPBR = useMemo(() => getFabricPBR(10, 10), []);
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
  const teapotGeo = useMemo(() => createTeapotBodyGeometry(), []);

  useEffect(() => {
    return () => {
      cushionGeos.forEach((g) => g.dispose());
      poufGeo.dispose();
      teapotGeo.dispose();
    };
  }, [cushionGeos, poufGeo, teapotGeo]);

  // Curated, naturally grouped pillow clusters (varied sizes, slight overlapping & natural slump)
  const mainBenchPillows = [
    { x: -3.55, yOffset: 0.21, zOffset: 0.23, tiltX: -0.22, yaw: 0.26, roll: -0.05, geoIdx: 0, color: '#e6dccb' },
    { x: -3.05, yOffset: 0.18, zOffset: 0.31, tiltX: -0.28, yaw: 0.14, roll: 0.04, geoIdx: 1, color: '#1b3564', velvet: true, sheenColor: '#6f8ec9' },
    { x: -2.05, yOffset: 0.21, zOffset: 0.22, tiltX: -0.2, yaw: -0.08, roll: 0.03, geoIdx: 0, color: '#ede4d5' },
    { x: -1.55, yOffset: 0.17, zOffset: 0.31, tiltX: -0.3, yaw: -0.18, roll: -0.06, geoIdx: 3, color: '#ffffff', kilim: true },
    { x: -0.35, yOffset: 0.15, zOffset: 0.26, tiltX: -0.24, yaw: 0.05, roll: 0.02, geoIdx: 2, color: '#0e5240', velvet: true, sheenColor: '#56a38c' },
    { x: 0.78, yOffset: 0.21, zOffset: 0.22, tiltX: -0.21, yaw: 0.11, roll: -0.04, geoIdx: 0, color: '#e8decb' },
    { x: 1.32, yOffset: 0.18, zOffset: 0.3, tiltX: -0.27, yaw: -0.15, roll: 0.05, geoIdx: 1, color: '#a84e2e', velvet: true, sheenColor: '#e08e6e' },
    { x: 2.55, yOffset: 0.21, zOffset: 0.22, tiltX: -0.22, yaw: -0.1, roll: 0.03, geoIdx: 0, color: '#ebe2d3' },
    { x: 3.12, yOffset: 0.18, zOffset: 0.3, tiltX: -0.28, yaw: -0.24, roll: -0.05, geoIdx: 1, color: '#1b3564', velvet: true, sheenColor: '#6f8ec9' },
    { x: 3.68, yOffset: 0.15, zOffset: 0.36, tiltX: -0.32, yaw: -0.45, roll: 0.06, geoIdx: 2, color: '#ffffff', kilim: true },
  ];

  const sideBenchPillows = [
    { x: -1.25, yOffset: 0.21, zOffset: 0.23, tiltX: -0.22, yaw: 0.22, roll: -0.04, geoIdx: 0, color: '#eae1d2' },
    { x: -0.78, yOffset: 0.18, zOffset: 0.31, tiltX: -0.28, yaw: 0.1, roll: 0.05, geoIdx: 3, color: '#ffffff', kilim: true },
    { x: 0.18, yOffset: 0.16, zOffset: 0.26, tiltX: -0.25, yaw: -0.06, roll: -0.03, geoIdx: 2, color: '#1b3564', velvet: true, sheenColor: '#6f8ec9' },
    { x: 1.05, yOffset: 0.21, zOffset: 0.22, tiltX: -0.2, yaw: -0.14, roll: 0.04, geoIdx: 0, color: '#e5dac7' },
    { x: 1.42, yOffset: 0.17, zOffset: 0.32, tiltX: -0.3, yaw: -0.32, roll: -0.06, geoIdx: 1, color: '#0e5240', velvet: true, sheenColor: '#56a38c' },
  ];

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
        fabricPBR={fabricPBR}
        kilimPBR={kilimPBR}
        cedarPBR={cedarPBR}
        cushionGeos={cushionGeos}
        pillowLayout={mainBenchPillows}
      />
      <SedariBanquette
        position={[-5.02, 0, 8.85]}
        rotation={[0, Math.PI / 2, 0]}
        length={3.9}
        fabricPBR={fabricPBR}
        kilimPBR={kilimPBR}
        cedarPBR={cedarPBR}
        cushionGeos={cushionGeos}
        pillowLayout={sideBenchPillows}
      />
      <SedariBanquette
        position={[5.02, 0, 8.85]}
        rotation={[0, -Math.PI / 2, 0]}
        length={3.9}
        fabricPBR={fabricPBR}
        kilimPBR={kilimPBR}
        cedarPBR={cedarPBR}
        cushionGeos={cushionGeos}
        pillowLayout={sideBenchPillows}
      />

      {/* Oiled Walnut Corner Consoles + Glowing Moroccan Pierced Brass Lamps */}
      {[-4.95, 4.95].map((cx) => (
        <group key={cx} position={[cx, floorLayers.woodTopY, 11.38]}>
          <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.0, 0.62, 1.0]} />
            <meshStandardMaterial
              map={walnutSlabPBR.map || null}
              normalMap={walnutSlabPBR.normalMap || null}
              roughnessMap={walnutSlabPBR.roughnessMap || null}
              roughness={1.0}
            />
          </mesh>
          {/* Turned Brass Lamp Base + Warm Glowing Linen/Alabaster Shade */}
          <mesh position={[0, 0.65, 0]}>
            <cylinderGeometry args={[0.11, 0.14, 0.06, 18]} />
            <meshStandardMaterial color={colors.brass} metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.87, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.16, 0.36, 20]} />
            <meshStandardMaterial
              color="#fff4db"
              emissive="#ffca7a"
              emissiveIntensity={1.65}
              roughness={0.45}
            />
          </mesh>
          <mesh position={[0, 1.06, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.015, 18]} />
            <meshStandardMaterial color={colors.brass} metalness={0.88} roughness={0.22} />
          </mesh>
        </group>
      ))}

      {/* Sculpted Woven Kilim Floor Pouf Resting Flat on Rug Surface */}
      <mesh
        geometry={poufGeo}
        position={[-2.15, rugSurfaceY + 0.165, 7.68]}
        rotation={[0, 0.42, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          map={kilimPBR.map || null}
          normalMap={kilimPBR.normalMap || null}
          roughness={0.9}
          sheen={0.7}
          sheenRoughness={0.65}
        />
      </mesh>

      {/* Sculpted Solid-Slab Oiled Walnut Coffee Table Resting Cleanly on Rug Surface */}
      <group position={[0, rugSurfaceY, 9.2]}>
        <RoundedBox
          args={[tw, 0.09, td]}
          radius={0.036}
          smoothness={2}
          position={[0, th - 0.045, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            map={walnutSlabPBR.map || null}
            normalMap={walnutSlabPBR.normalMap || null}
            normalScale={[0.45, 0.45]}
            roughnessMap={walnutSlabPBR.roughnessMap || null}
            roughness={0.95}
          />
        </RoundedBox>

        {[-0.58, 0.58].map((lx) => (
          <mesh key={lx} position={[lx, (th - 0.08) / 2, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.22, th - 0.08, 20]} />
            <meshStandardMaterial color={colors.cedarDark} roughness={0.44} />
          </mesh>
        ))}

        {/* Hammered Brass Siniya Tea Tray + Sculpted LatheGeometry Moroccan Berrad */}
        <group position={[-0.36, th, 0.04]}>
          <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.37, 0.34, 0.02, 28]} />
            <meshStandardMaterial color={colors.brass} metalness={0.9} roughness={0.18} />
          </mesh>
          <mesh geometry={teapotGeo} position={[-0.07, 0.018, 0]} castShadow>
            <meshStandardMaterial color="#e0be72" metalness={0.92} roughness={0.16} />
          </mesh>
          <mesh position={[0.035, 0.13, 0]} rotation={[0, 0, -0.68]} castShadow>
            <cylinderGeometry args={[0.01, 0.02, 0.15, 10]} />
            <meshStandardMaterial color="#e0be72" metalness={0.92} roughness={0.16} />
          </mesh>
          <mesh position={[-0.145, 0.13, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.055, 0.01, 10, 18, Math.PI]} />
            <meshStandardMaterial color="#e0be72" metalness={0.92} roughness={0.16} />
          </mesh>

          {[
            [0.14, 0.09],
            [0.17, -0.06],
            [0.04, -0.15],
            [0.02, 0.16],
          ].map(([gx, gz], idx) => (
            <mesh key={idx} position={[gx, 0.055, gz]} castShadow>
              <cylinderGeometry args={[0.027, 0.022, 0.078, 14]} />
              <meshPhysicalMaterial
                color={idx % 2 === 0 ? '#c46a19' : '#0b664b'}
                roughness={0.08}
                clearcoat={1.0}
                metalness={0.1}
              />
            </mesh>
          ))}
        </group>

        {/* Stacked Hardcover Architecture Monographs & Glowing Amber Glass Candle */}
        <mesh position={[0.48, th + 0.016, 0.12]} rotation={[0, -0.16, 0]} castShadow>
          <boxGeometry args={[0.42, 0.032, 0.31]} />
          <meshStandardMaterial color="#2a2f36" roughness={0.72} />
        </mesh>
        <mesh position={[0.47, th + 0.046, 0.11]} rotation={[0, -0.22, 0]} castShadow>
          <boxGeometry args={[0.37, 0.028, 0.27]} />
          <meshStandardMaterial color="#f3ede1" roughness={0.78} />
        </mesh>
        <mesh position={[0.56, th + 0.052, -0.24]} castShadow>
          <cylinderGeometry args={[0.044, 0.04, 0.1, 18]} />
          <meshStandardMaterial
            color="#a64f12"
            emissive="#ffa838"
            emissiveIntensity={1.45}
            roughness={0.22}
          />
        </mesh>
      </group>
    </group>
  );
}
