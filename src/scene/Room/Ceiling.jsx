'use client';

import { useMemo } from 'react';
import { RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getWoodPBR } from '@/lib/createPBRMaterials';

const SPUTNIK_ARMS = [
  [0.65, 0.22, 0.15],
  [-0.62, 0.28, -0.18],
  [0.18, 0.32, 0.64],
  [-0.22, 0.18, -0.66],
  [0.48, -0.24, 0.46],
  [-0.46, -0.22, 0.48],
  [0.45, -0.26, -0.46],
  [-0.48, -0.2, -0.44],
  [0.24, 0.56, -0.28],
  [-0.26, -0.52, 0.22],
];

function SputnikChandelier({ position, dropLength = 1.25 }) {
  return (
    <group position={position}>
      <mesh position={[0, dropLength / 2, 0]}>
        <cylinderGeometry args={[0.013, 0.013, dropLength, 10]} />
        <meshStandardMaterial color="#c99e4c" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, dropLength - 0.02, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.03, 16]} />
        <meshStandardMaterial color="#c99e4c" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial color="#d4ab58" metalness={0.92} roughness={0.18} />
      </mesh>
      {SPUTNIK_ARMS.map(([ax, ay, az], idx) => {
        const len = Math.hypot(ax, ay, az);
        return (
          <group key={idx}>
            <mesh
              position={[ax * 0.5, ay * 0.5, az * 0.5]}
              rotation={[
                Math.atan2(az, ay),
                0,
                -Math.atan2(ax, Math.hypot(ay, az)),
              ]}
            >
              <cylinderGeometry args={[0.009, 0.009, len, 8]} />
              <meshStandardMaterial color="#c99e4c" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[ax, ay, az]}>
              <sphereGeometry args={[0.068, 14, 14]} />
              <meshStandardMaterial
                color="#fff9eb"
                emissive="#ffdf9e"
                emissiveIntensity={2.6}
                roughness={0.14}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function RecessedDownlight({ position }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.09, 0.09, 0.015, 16]} />
        <meshStandardMaterial color="#231f1c" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh position={[0, -0.009, 0]}>
        <cylinderGeometry args={[0.064, 0.064, 0.008, 16]} />
        <meshStandardMaterial
          color="#fffaf0"
          emissive="#ffe2ab"
          emissiveIntensity={2.2}
        />
      </mesh>
    </group>
  );
}

export function Ceiling() {
  const { room, skylight, colors } = SCENE_CONFIG;
  const cedarPBR = useMemo(() => getWoodPBR(3, 1, true), []);

  const t = room.wallThickness;
  const centralWidth = room.patioHalfWidth * 2 + t * 2;
  const centralNorthZ = -room.halfDepth - t;
  const centralSouthZ = room.patioHalfDepth + t;

  const highSlabY = room.height + room.ceilingThickness / 2;
  const wingSlabY = room.wingHeight + room.ceilingThickness / 2;

  const northSlabDepth = -skylight.depth / 2 - centralNorthZ;
  const southSlabDepth = centralSouthZ - skylight.depth / 2;
  const sideSlabWidth = (centralWidth - skylight.width) / 2;

  const wingSpanX = room.halfWidth - room.patioHalfWidth + t;
  const wingCenterX =
    room.patioHalfWidth + (room.halfWidth - room.patioHalfWidth) / 2;
  const wingSpanZ = room.patioHalfDepth * 2 + t * 2;

  const salonDepth = room.halfDepth - room.patioHalfDepth + t;
  const salonCenterZ =
    room.patioHalfDepth + (room.halfDepth - room.patioHalfDepth) / 2;

  const louverZList = useMemo(() => {
    const step = skylight.depth / (skylight.louverCount + 1);
    return Array.from(
      { length: skylight.louverCount },
      (_, idx) => -skylight.depth / 2 + step * (idx + 1)
    );
  }, [skylight.depth, skylight.louverCount]);

  return (
    <group>
      <RigidBody type="fixed" friction={0} restitution={0}>
        {/* Double-Height Coffered Roof */}
        <mesh position={[0, highSlabY, centralNorthZ + northSlabDepth / 2]} castShadow>
          <boxGeometry args={[centralWidth, room.ceilingThickness, northSlabDepth]} />
          <meshStandardMaterial color={colors.ceiling} roughness={0.86} />
        </mesh>
        <mesh position={[0, highSlabY, centralSouthZ - southSlabDepth / 2]} castShadow>
          <boxGeometry args={[centralWidth, room.ceilingThickness, southSlabDepth]} />
          <meshStandardMaterial color={colors.ceiling} roughness={0.86} />
        </mesh>
        <mesh position={[-(skylight.width / 2 + sideSlabWidth / 2), highSlabY, 0]} castShadow>
          <boxGeometry args={[sideSlabWidth, room.ceilingThickness, skylight.depth]} />
          <meshStandardMaterial color={colors.ceiling} roughness={0.86} />
        </mesh>
        <mesh position={[skylight.width / 2 + sideSlabWidth / 2, highSlabY, 0]} castShadow>
          <boxGeometry args={[sideSlabWidth, room.ceilingThickness, skylight.depth]} />
          <meshStandardMaterial color={colors.ceiling} roughness={0.86} />
        </mesh>

        {/* Skylight Glass */}
        <mesh
          position={[
            0,
            room.height + skylight.wellHeight + skylight.glassThickness / 2,
            0,
          ]}
        >
          <boxGeometry
            args={[skylight.width + 0.3, skylight.glassThickness, skylight.depth + 0.3]}
          />
          <meshPhysicalMaterial
            color="#eef7ff"
            transparent
            opacity={0.14}
            roughness={0.04}
            clearcoat={1.0}
          />
        </mesh>

        {/* Wing & Salon Ceilings */}
        <mesh position={[-wingCenterX, wingSlabY, 0]} castShadow>
          <boxGeometry args={[wingSpanX, room.ceilingThickness, wingSpanZ]} />
          <meshStandardMaterial color={colors.ceiling} roughness={0.86} />
        </mesh>
        <mesh position={[wingCenterX, wingSlabY, 0]} castShadow>
          <boxGeometry args={[wingSpanX, room.ceilingThickness, wingSpanZ]} />
          <meshStandardMaterial color={colors.ceiling} roughness={0.86} />
        </mesh>
        <mesh position={[0, wingSlabY, salonCenterZ]} castShadow>
          <boxGeometry args={[centralWidth, room.ceilingThickness, salonDepth]} />
          <meshStandardMaterial color={colors.ceiling} roughness={0.86} />
        </mesh>
      </RigidBody>

      {/* Oiled Cedar Skylight Louver Beams */}
      {louverZList.map((zPos) => (
        <mesh
          key={zPos}
          position={[0, room.height + skylight.louverHeight / 2, zPos]}
          castShadow
        >
          <boxGeometry
            args={[skylight.width - 0.04, skylight.louverHeight, skylight.louverThickness]}
          />
          <meshStandardMaterial
            map={cedarPBR.map || null}
            normalMap={cedarPBR.normalMap || null}
            roughnessMap={cedarPBR.roughnessMap || null}
            roughness={1.0}
          />
        </mesh>
      ))}

      {/* Salon Oiled Cedar Ceiling Beams */}
      {[7.0, 8.6, 10.2, 11.6].map((zPos) => (
        <mesh key={`beam-${zPos}`} position={[0, room.wingHeight - 0.09, zPos]} castShadow>
          <boxGeometry args={[room.patioHalfWidth * 2 - 0.1, 0.16, 0.14]} />
          <meshStandardMaterial
            map={cedarPBR.map || null}
            normalMap={cedarPBR.normalMap || null}
            roughnessMap={cedarPBR.roughnessMap || null}
            roughness={1.0}
          />
        </mesh>
      ))}

      {/* Sculptural Brushed-Brass Sputnik Chandeliers */}
      <SputnikChandelier position={[0.65, room.height - 1.35, 1.4]} dropLength={1.35} />
      <SputnikChandelier position={[-0.75, room.height - 1.05, -2.6]} dropLength={1.05} />

      {/* Recessed Architectural Downlights */}
      {[
        [-8.3, room.wingHeight - 0.01, -3.2],
        [-8.3, room.wingHeight - 0.01, 3.2],
        [8.3, room.wingHeight - 0.01, -3.2],
        [8.3, room.wingHeight - 0.01, 3.2],
        [-2.6, room.wingHeight - 0.01, 7.8],
        [2.6, room.wingHeight - 0.01, 7.8],
        [-2.6, room.wingHeight - 0.01, 10.8],
        [2.6, room.wingHeight - 0.01, 10.8],
      ].map(([lx, ly, lz], idx) => (
        <RecessedDownlight key={idx} position={[lx, ly, lz]} />
      ))}
    </group>
  );
}
