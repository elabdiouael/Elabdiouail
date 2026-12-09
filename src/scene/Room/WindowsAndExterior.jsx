'use client';

import { useEffect, useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import {
  getFabricPBR,
  getTadelaktPBR,
  getTravertinePBR,
} from '@/lib/createPBRMaterials';
import {
  createBotanicalLeafGeometry,
  createDrapedCurtainGeometry,
} from '@/lib/createSculptedGeometries';

function ArchitecturalWindow({
  position,
  rotation = [0, 0, 0],
  width,
  height,
  drapes = true,
  bronzeMat,
  glassMat,
  fabricPBR,
}) {
  const { room, colors } = SCENE_CONFIG;
  const frameDepth = room.wallThickness + 0.05;
  const bar = 0.062;
  const mullion = 0.044;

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
                <meshPhysicalMaterial
                  map={fabricPBR.map || null}
                  normalMap={fabricPBR.normalMap || null}
                  normalScale={[0.45, 0.45]}
                  color={colors.linenCurtain}
                  roughness={0.88}
                  sheen={0.75}
                  sheenRoughness={0.62}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  );
}

function CourtyardPalm({ position, scale = 1, frondGeo }) {
  const frondAngles = [0, 0.58, 1.15, 1.75, 2.35, 2.95, 3.55, 4.15, 4.75, 5.35, 5.9];
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.3, 0]} rotation={[0.05, 0, 0.03]} castShadow>
        <cylinderGeometry args={[0.15, 0.23, 2.6, 12]} />
        <meshStandardMaterial color="#6a503b" roughness={0.92} />
      </mesh>
      <mesh position={[0.08, 3.45, 0.1]} rotation={[0.08, 0, -0.02]} castShadow>
        <cylinderGeometry args={[0.11, 0.15, 2.1, 12]} />
        <meshStandardMaterial color="#755a43" roughness={0.92} />
      </mesh>
      <group position={[0.14, 4.42, 0.16]}>
        {frondAngles.map((ang, idx) => (
          <mesh
            key={idx}
            geometry={frondGeo}
            rotation={[0.25 + (idx % 3) * 0.12, ang, 0]}
            scale={[1.05, 1.0, 1.0 + (idx % 2) * 0.18]}
            castShadow
          >
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#456336' : '#577743'}
              roughness={0.78}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CourtyardOliveAndBougainvillea({ position, scale = 1, hasBlooms = false }) {
  const { colors } = SCENE_CONFIG;
  const canopy = [
    { pos: [0, 2.55, 0], s: [1.45, 0.85, 1.35], c: '#4f683f' },
    { pos: [0.8, 2.25, 0.42], s: [1.05, 0.68, 0.98], c: '#607a4e' },
    { pos: [-0.72, 2.38, -0.35], s: [1.12, 0.72, 1.02], c: '#445c36' },
    { pos: [0.22, 2.98, -0.4], s: [0.95, 0.62, 0.9], c: '#678254' },
  ];

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.0, 0]} rotation={[0.04, 0, -0.04]} castShadow>
        <cylinderGeometry args={[0.13, 0.22, 2.0, 10]} />
        <meshStandardMaterial color="#584333" roughness={0.92} />
      </mesh>
      <mesh position={[0.3, 1.85, 0.15]} rotation={[0.2, 0, -0.42]}>
        <cylinderGeometry args={[0.07, 0.11, 0.95, 8]} />
        <meshStandardMaterial color="#584333" roughness={0.92} />
      </mesh>
      {canopy.map((b, idx) => (
        <mesh key={idx} position={b.pos} scale={b.s} castShadow>
          <dodecahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial color={b.c} roughness={0.86} />
        </mesh>
      ))}
      {hasBlooms &&
        [
          [0.95, 2.05, 0.72, 0.2],
          [0.72, 1.88, 0.85, 0.16],
          [-0.82, 2.1, 0.62, 0.19],
          [-0.6, 1.92, 0.76, 0.15],
          [0.25, 2.65, 0.88, 0.18],
          [0.48, 2.52, 0.78, 0.15],
        ].map(([bx, by, bz, br], idx) => (
          <mesh key={`bloom-${idx}`} position={[bx, by, bz]}>
            <dodecahedronGeometry args={[br, 0]} />
            <meshStandardMaterial color={colors.bougainvillea} roughness={0.85} />
          </mesh>
        ))}
    </group>
  );
}

export function WindowsAndExterior() {
  const { room, colors, materials } = SCENE_CONFIG;
  const fabricPBR = useMemo(() => getFabricPBR(8, 10), []);
  const plasterPBR = useMemo(() => getTadelaktPBR(8, 2), []);
  const terracePBR = useMemo(() => getTravertinePBR(10, 4), []);
  const palmFrondGeo = useMemo(() => createBotanicalLeafGeometry(2.15, 0.55, 0.72), []);

  const bronzeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: colors.darkBronze,
        metalness: materials.ironMetalness,
        roughness: materials.ironRoughness,
      }),
    [colors.darkBronze, materials.ironMetalness, materials.ironRoughness]
  );

  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#edf6ff',
        transparent: true,
        opacity: 0.15,
        roughness: 0.04,
        metalness: 0.05,
        ior: 1.5,
        reflectivity: 0.95,
        clearcoat: 1.0,
      }),
    []
  );

  useEffect(() => {
    return () => {
      palmFrondGeo.dispose();
      bronzeMat.dispose();
      glassMat.dispose();
    };
  }, [palmFrondGeo, bronzeMat, glassMat]);

  const t = room.wallThickness;
  const wx = room.halfWidth + t / 2;
  const px = room.patioHalfWidth + t / 2;
  const hz = room.halfDepth + t / 2;
  const pz = room.patioHalfDepth + t / 2;

  const winShared = { bronzeMat, glassMat, fabricPBR };

  return (
    <group>
      {/* Floor-to-Ceiling Charcoal-Bronze Gallery Wing Windows */}
      <ArchitecturalWindow
        {...winShared}
        position={[-wx, 1.995, 0]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.2}
        height={3.71}
      />
      <ArchitecturalWindow
        {...winShared}
        position={[wx, 1.995, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.2}
        height={3.71}
      />
      {[-8.3, 8.3].map((xPos) => (
        <group key={xPos}>
          <ArchitecturalWindow {...winShared} position={[xPos, 1.995, -pz]} width={2.2} height={3.71} />
          <ArchitecturalWindow
            {...winShared}
            position={[xPos, 1.995, pz]}
            rotation={[0, Math.PI, 0]}
            width={2.2}
            height={3.71}
          />
        </group>
      ))}

      {/* South Moroccan Salon Serjem Trio */}
      <ArchitecturalWindow
        {...winShared}
        position={[0, 2.485, hz]}
        rotation={[0, Math.PI, 0]}
        width={4.6}
        height={2.53}
      />
      <ArchitecturalWindow
        {...winShared}
        position={[-px, 2.485, 8.9]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.5}
        height={2.53}
      />
      <ArchitecturalWindow
        {...winShared}
        position={[px, 2.485, 8.9]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.5}
        height={2.53}
      />

      {/* North Stairwell Curtain-Wall & Panoramic Mezzanine Window */}
      <ArchitecturalWindow {...winShared} position={[1.2, 4.425, -hz]} width={4.8} height={2.45} />
      <ArchitecturalWindow
        {...winShared}
        position={[-px, 2.925, -8.9]}
        rotation={[0, Math.PI / 2, 0]}
        width={2.4}
        height={5.15}
        drapes={false}
      />
      <ArchitecturalWindow
        {...winShared}
        position={[px, 1.625, -8.9]}
        rotation={[0, -Math.PI / 2, 0]}
        width={2.2}
        height={1.35}
        drapes={false}
      />

      {/* STRICTLY EXTERIOR COURTYARD GROUNDS (Below y = -0.05 — NEVER clips interior floors!) */}
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[104, 0.12, 104]} />
        <meshStandardMaterial color={colors.exteriorGrass} roughness={0.94} />
      </mesh>

      {/* 4 Perimeter Travertine Courtyard Terrace Aprons Strictly Outside House Footprint */}
      <mesh position={[-15.2, -0.08, 0]} receiveShadow>
        <boxGeometry args={[7.8, 0.08, 34]} />
        <meshStandardMaterial
          map={terracePBR.map || null}
          normalMap={terracePBR.normalMap || null}
          roughness={0.68}
        />
      </mesh>
      <mesh position={[15.2, -0.08, 0]} receiveShadow>
        <boxGeometry args={[7.8, 0.08, 34]} />
        <meshStandardMaterial
          map={terracePBR.map || null}
          normalMap={terracePBR.normalMap || null}
          roughness={0.68}
        />
      </mesh>
      <mesh position={[0, -0.08, 15.8]} receiveShadow>
        <boxGeometry args={[24, 0.08, 6.8]} />
        <meshStandardMaterial
          map={terracePBR.map || null}
          normalMap={terracePBR.normalMap || null}
          roughness={0.68}
        />
      </mesh>
      <mesh position={[0, -0.08, -15.8]} receiveShadow>
        <boxGeometry args={[24, 0.08, 6.8]} />
        <meshStandardMaterial
          map={terracePBR.map || null}
          normalMap={terracePBR.normalMap || null}
          roughness={0.68}
        />
      </mesh>

      {/* Shimmering Exterior Riad Reflecting Pool Outside West Gallery */}
      <mesh position={[-14.5, -0.032, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.02, 10.2]} />
        <meshPhysicalMaterial
          color="#1d6570"
          roughness={0.04}
          metalness={0.12}
          clearcoat={1.0}
        />
      </mesh>

      {/* Sunlit Plastered Warm Ochre Riad Garden Compound Walls with Limestone Coping & Hedgerow */}
      {[
        { pos: [0, 1.55, -24.5], args: [52, 3.1, 0.45], hedgePos: [0, 0.65, -23.6], hedgeArgs: [48, 1.3, 1.2] },
        { pos: [0, 1.55, 24.5], args: [52, 3.1, 0.45], hedgePos: [0, 0.65, 23.6], hedgeArgs: [48, 1.3, 1.2] },
        { pos: [-25.5, 1.55, 0], args: [0.45, 3.1, 49], hedgePos: [-24.6, 0.65, 0], hedgeArgs: [1.2, 1.3, 46] },
        { pos: [25.5, 1.55, 0], args: [0.45, 3.1, 49], hedgePos: [24.6, 0.65, 0], hedgeArgs: [1.2, 1.3, 46] },
      ].map((w, idx) => (
        <group key={idx}>
          <group position={w.pos}>
            <mesh receiveShadow>
              <boxGeometry args={w.args} />
              <meshStandardMaterial
                map={plasterPBR.map || null}
                normalMap={plasterPBR.normalMap || null}
                color="#c99b73"
                roughness={0.86}
              />
            </mesh>
            <mesh position={[0, 1.58, 0]}>
              <boxGeometry args={[w.args[0] + 0.14, 0.1, w.args[2] + 0.14]} />
              <meshStandardMaterial color="#e5dac8" roughness={0.62} />
            </mesh>
          </group>
          {/* Lush Mediterranean Laurel/Cypress Courtyard Hedge Border */}
          <mesh position={w.hedgePos} receiveShadow>
            <boxGeometry args={w.hedgeArgs} />
            <meshStandardMaterial color="#3f5931" roughness={0.92} />
          </mesh>
        </group>
      ))}

      {/* Lush Layered Palms, Olive Trees & Bougainvillea Framing Every Window View */}
      <CourtyardPalm position={[-16.2, -0.05, -2.0]} scale={1.12} frondGeo={palmFrondGeo} />
      <CourtyardPalm position={[-9.2, -0.05, 9.6]} scale={1.06} frondGeo={palmFrondGeo} />
      <CourtyardPalm position={[16.2, -0.05, 2.0]} scale={1.16} frondGeo={palmFrondGeo} />
      <CourtyardPalm position={[-2.0, -0.05, -16.2]} scale={1.22} frondGeo={palmFrondGeo} />
      <CourtyardPalm position={[2.8, -0.05, 16.4]} scale={1.14} frondGeo={palmFrondGeo} />

      <CourtyardOliveAndBougainvillea position={[-15.8, -0.05, 2.8]} scale={1.15} hasBlooms />
      <CourtyardOliveAndBougainvillea position={[-9.2, -0.05, -9.2]} scale={1.12} hasBlooms />
      <CourtyardOliveAndBougainvillea position={[-12.2, -0.05, 7.6]} scale={1.1} hasBlooms />
      <CourtyardOliveAndBougainvillea position={[15.4, -0.05, -2.2]} scale={1.2} hasBlooms />
      <CourtyardOliveAndBougainvillea position={[9.4, -0.05, 9.4]} scale={1.08} hasBlooms />
      <CourtyardOliveAndBougainvillea position={[9.4, -0.05, -9.4]} scale={1.12} />
      <CourtyardOliveAndBougainvillea position={[-2.6, -0.05, 16.2]} scale={1.22} hasBlooms />
      <CourtyardOliveAndBougainvillea position={[3.6, -0.05, -15.8]} scale={1.28} hasBlooms />
    </group>
  );
}
