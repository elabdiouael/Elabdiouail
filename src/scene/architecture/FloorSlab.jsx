'use client';

import { useEffect, useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { MUSEUM } from '@/config/museum.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { addBox, QuadBuilder } from '@/scene/architecture/geometry/QuadBuilder';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

const SLAB_DEPTH = 0.3;

/**
 * Single continuous honed-stone floor at y = 0 (no coplanar overlaps): large-format
 * tiles in running bond come from a world-space joint shader, not extra planes.
 */
export function FloorSlab() {
  const { bounds, wallThickness: T } = MUSEUM;
  const { floor } = SCENE_CONFIG.materials;
  const half = T / 2;
  const geometry = useMemo(() => {
    const b = new QuadBuilder();
    addBox([bounds.minX - half, -SLAB_DEPTH, bounds.minZ - half], [bounds.maxX + half, 0, bounds.maxZ + half], (f) =>
      f === 'py' ? b : null
    );
    return b.build();
  }, [bounds, half]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const joints = useMemo(
    () => ({ size: floor.joint, width: floor.jointWidth, darken: floor.jointDarken, variation: floor.tileVariation, roughnessRange: floor.roughnessRange }),
    [floor]
  );

  const w = bounds.maxX - bounds.minX + T;
  const d = bounds.maxZ - bounds.minZ + T;
  return (
    <group>
      <mesh geometry={geometry} receiveShadow matrixAutoUpdate={false}>
        <SurfaceMaterial finish="stone" joints={joints} gi />
      </mesh>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[w / 2, SLAB_DEPTH / 2, d / 2]} position={[0, -SLAB_DEPTH / 2, 0]} />
      </RigidBody>
    </group>
  );
}
