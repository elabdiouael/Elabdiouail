'use client';

import { RoundedBox } from '@react-three/drei';
import { SCENE_CONFIG } from '@/config/scene.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

const CUPS = [
  [0.16, 0.1, 0.4],
  [0.19, -0.08, 1.9],
  [0.03, -0.17, 3.1],
];

/** Oiled walnut slab table styled with a real scanned tea set on a brass siniya, books and a candle. */
export function CoffeeTableSet({ position }) {
  const { salon, colors, props } = SCENE_CONFIG;
  const [tw, th, td] = salon.tableSize;
  const trayTop = th + 0.02;

  return (
    <group position={position}>
      <RoundedBox args={[tw, 0.09, td]} radius={0.036} smoothness={3} position={[0, th - 0.045, 0]} castShadow receiveShadow>
        <PBRMaterial slot="cedar" repeat={[1.2, 0.8]} roughness={0.7} />
      </RoundedBox>
      {[-0.58, 0.58].map((lx) => (
        <mesh key={lx} position={[lx, (th - 0.08) / 2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.17, 0.22, th - 0.08, 24]} />
          <PBRMaterial slot="cedar" repeat={[1, 0.5]} roughness={0.75} />
        </mesh>
      ))}

      {/* Hammered brass siniya tray + scanned teapot, cups and sugar bowl */}
      <group position={[-0.36, th, 0.04]}>
        <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.37, 0.34, 0.02, 48]} />
          <meshStandardMaterial color={colors.brass} metalness={0.92} roughness={0.24} />
        </mesh>
        <ArchvizModel slot="teapot" height={props.teapotHeight} position={[-0.08, 0.02, 0]} rotation={[0, 0.6, 0]} />
        <ArchvizModel slot="sugarBowl" height={props.sugarBowlHeight} position={[0.04, 0.02, 0.17]} />
        {CUPS.map(([x, z, yaw]) => (
          <ArchvizModel key={yaw} slot="teaCup" height={props.teaCupHeight} position={[x, 0.02, z]} rotation={[0, yaw, 0]} />
        ))}
      </group>

      {/* Stacked monographs, scanned jug and a warm amber candle */}
      <mesh position={[0.48, trayTop - 0.004, 0.12]} rotation={[0, -0.16, 0]} castShadow>
        <boxGeometry args={[0.42, 0.032, 0.31]} />
        <meshStandardMaterial color={colors.bookCharcoal} roughness={0.72} />
      </mesh>
      <mesh position={[0.47, trayTop + 0.026, 0.11]} rotation={[0, -0.22, 0]} castShadow>
        <boxGeometry args={[0.37, 0.028, 0.27]} />
        <meshStandardMaterial color={colors.bookIvory} roughness={0.78} />
      </mesh>
      <ArchvizModel slot="jug" height={props.jugHeight * 0.8} position={[0.42, th, -0.3]} rotation={[0, 2.2, 0]} />
      <mesh position={[0.7, th + 0.05, -0.18]} castShadow>
        <cylinderGeometry args={[0.044, 0.04, 0.1, 24]} />
        <meshStandardMaterial color="#a64f12" emissive="#ffa838" emissiveIntensity={1.45} roughness={0.22} />
      </mesh>
    </group>
  );
}
