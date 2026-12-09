'use client';

import { useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { FURNITURE } from '@/config/furniture.config';
import { wallMount } from '@/data/placements';
import { GroundedMonolith } from '@/scene/architecture/GroundedMonolith';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { getSoftRectGlowTexture } from '@/scene/lighting/lightTextures';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

/** Slim brass floor lamp with a glowing linen drum shade and a baked warm wall glow. */
function FloorLamp({ lamp }) {
  const shadeY = lamp.height - lamp.shadeHeight / 2;
  const glow = useMemo(() => new THREE.Color(lamp.glow).multiplyScalar(lamp.glowIntensity), [lamp]);
  const mount = wallMount('loungeWest', lamp.pos[2], 1, shadeY, 0.004);
  return (
    <group>
      <group position={lamp.pos}>
        <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.15, 0.16, 0.02, 32]} />
          <meshStandardMaterial color="#2a2622" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, shadeY / 2, 0]} castShadow>
          <cylinderGeometry args={[0.011, 0.011, shadeY, 10]} />
          <meshStandardMaterial color="#b8925e" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh position={[0, shadeY, 0]}>
          <cylinderGeometry args={[lamp.shadeRadius[0], lamp.shadeRadius[1], lamp.shadeHeight, 32, 1, true]} />
          <meshStandardMaterial color={lamp.color} emissive={glow} emissiveIntensity={0.55} side={THREE.DoubleSide} roughness={0.9} />
        </mesh>
      </group>
      <mesh position={mount.position} rotation={mount.rotation} renderOrder={1} raycast={() => null}>
        <planeGeometry args={[1.6, 2.2]} />
        <meshBasicMaterial color={lamp.glow} map={getSoftRectGlowTexture(128)} transparent opacity={0.28}
          blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Intentional corner vignette in the lounge: oak-slat panel (in OakSlats), console, monographs, vessel, lamp. */
export function LoungeVignette() {
  const v = FURNITURE.vignette;
  const [w, h, d] = v.console.size;
  const books = v.books.map((b, i) => ({
    ...b,
    y: h + v.books.slice(0, i).reduce((sum, o) => sum + o.size[1], 0) + b.size[1] / 2,
    rot: 0.15 - i * 0.1,
  }));
  return (
    <group>
      <group position={v.console.pos}>
        <GroundedMonolith name="shell_console_lounge" w={w} h={h} d={d} capFinish="stone" capColor="#bfa985">
          <SurfaceMaterial finish="stone" color={v.console.color} />
        </GroundedMonolith>
        {books.map((b) => (
          <mesh key={b.color} position={[0, b.y, -0.35]} rotation={[0, b.rot, 0]} castShadow>
            <boxGeometry args={b.size} />
            <meshStandardMaterial color={b.color} roughness={0.7} />
          </mesh>
        ))}
        <ArchvizModel slot={v.vessel.slot} height={v.vessel.height} position={[0, h, 0.3]} rotation={[0, 0.4, 0]} />
        <RigidBody type="fixed" colliders={false}>
          <CuboidCollider args={[w / 2, h / 2, d / 2]} position={[0, h / 2, 0]} />
        </RigidBody>
      </group>
      <FloorLamp lamp={v.lamp} />
    </group>
  );
}

