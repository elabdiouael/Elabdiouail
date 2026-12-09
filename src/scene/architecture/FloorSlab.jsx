'use client';

import { useEffect, useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { MUSEUM } from '@/config/museum.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { bakeTag, SHELL_NAMES } from '@/baking/bakeRegistry';
import { buildFloor, FLOOR_SLAB_DEPTH as SLAB_DEPTH } from '@/scene/architecture/geometry/buildFloor';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

/**
 * Single continuous honed-stone floor at y = 0 (no coplanar overlaps): large-format
 * tiles in running bond come from a world-space joint shader, not extra planes.
 */
export function FloorSlab() {
  const { bounds, wallThickness: T } = MUSEUM;
  const { floor } = SCENE_CONFIG.materials;
  const geometry = useMemo(() => buildFloor(), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const joints = useMemo(
    () => ({ size: floor.joint, width: floor.jointWidth, darken: floor.jointDarken, variation: floor.tileVariation, roughnessRange: floor.roughnessRange }),
    [floor]
  );

  const w = bounds.maxX - bounds.minX + T;
  const d = bounds.maxZ - bounds.minZ + T;
  return (
    <group>
      <mesh name={SHELL_NAMES.floor} userData={bakeTag('floors')} geometry={geometry} receiveShadow matrixAutoUpdate={false}>
        <SurfaceMaterial finish="stone" joints={joints} gi />
      </mesh>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[w / 2, SLAB_DEPTH / 2, d / 2]} position={[0, -SLAB_DEPTH / 2, 0]} />
      </RigidBody>
    </group>
  );
}
