'use client';

import { useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { FURNITURE } from '@/config/furniture.config';
import { ArchvizModel } from '@/scene/assets/ArchvizModel';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

/** Reading-nook side table: walnut pedestal, honed travertine top, stacked art books, cup and lamp. */
export function NookSideTable() {
  const { table: t, lamp, books, cup } = FURNITURE.nook;
  const top = t.height;
  const cupGeo = useMemo(
    () => new THREE.LatheGeometry([[0, 0], [cup.radius * 0.8, 0], [cup.radius, cup.height], [cup.radius - 0.004, cup.height], [cup.radius * 0.78, 0.006], [0, 0.006]].map(([x, y]) => new THREE.Vector2(x, y)), 20),
    [cup]
  );
  const stackY = top;

  return (
    <group position={t.pos}>
      <mesh position={[0, (top - t.topThickness) / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.07, 0.16, top - t.topThickness, 20]} />
        <meshStandardMaterial color={t.baseColor} roughness={0.55} />
      </mesh>
      <mesh position={[0, top - t.topThickness / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[t.topRadius, t.topRadius, t.topThickness, 36]} />
        <SurfaceMaterial finish="stone" />
      </mesh>
      {books.map((b, i) => {
        const y = stackY + books.slice(0, i).reduce((h, o) => h + o.size[1], 0) + b.size[1] / 2;
        return (
          <mesh key={b.color} position={[-0.09, y, 0.06]} rotation={[0, 0.25 - i * 0.12, 0]} castShadow>
            <boxGeometry args={b.size} />
            <meshStandardMaterial color={b.color} roughness={0.75} />
          </mesh>
        );
      })}
      <mesh geometry={cupGeo} position={[0.14, top, 0.1]} castShadow>
        <meshStandardMaterial color={cup.color} roughness={0.25} />
      </mesh>
      <ArchvizModel slot={lamp.slot} height={lamp.height} position={[0.08, top, -0.12]} rotation={[0, lamp.rotY, 0]} />
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[t.topRadius, top / 2, t.topRadius]} position={[0, top / 2, 0]} />
      </RigidBody>
    </group>
  );
}
