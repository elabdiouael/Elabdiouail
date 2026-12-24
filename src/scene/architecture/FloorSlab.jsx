'use client';

import { useEffect, useMemo } from 'react';
import { MUSEUM } from '@/config/museum.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { bakeTag, SHELL_NAMES } from '@/baking/bakeRegistry';
import { buildFloors, FLOOR_SLAB_DEPTH as SLAB_DEPTH } from '@/scene/architecture/geometry/buildFloor';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { Solid } from '@/scene/physics/Solid';

/**
 * One level floor at y = 0 (no coplanar overlaps) in four finishes: polished stone
 * (atrium, lounge; joints come from a world-space shader, not extra planes), oak
 * herringbone (career wing) and wool carpet (cinema).
 */
export function FloorSlab() {
  const { bounds, wallThickness: T } = MUSEUM;
  const { floor } = SCENE_CONFIG.materials;
  const sections = useMemo(() => buildFloors(), []);
  useEffect(() => () => sections.forEach((s) => s.geometry.dispose()), [sections]);

  const joints = useMemo(
    () => ({ size: floor.joint, width: floor.jointWidth, darken: floor.jointDarken, variation: floor.tileVariation, roughnessRange: floor.roughnessRange, jointRoughness: floor.jointRoughness }),
    [floor]
  );

  const w = bounds.maxX - bounds.minX + T;
  const d = bounds.maxZ - bounds.minZ + T;
  return (
    <group>
      {sections.map((s) => (
        <mesh renderOrder={SCENE_CONFIG.renderOrder.shell} key={s.key} name={SHELL_NAMES.floor(s.key)} userData={{ ...bakeTag(s.key === 'cinema' ? 'cinema' : 'floors'), probeZone: s.zone }}
          geometry={s.geometry} receiveShadow matrixAutoUpdate={false}>
          <SurfaceMaterial finish={s.finish} joints={s.finish === 'stone' ? joints : null} gi />
        </mesh>
      ))}
      <Solid half={[w / 2, SLAB_DEPTH / 2, d / 2]} position={[0, -SLAB_DEPTH / 2, 0]} />
    </group>
  );
}
