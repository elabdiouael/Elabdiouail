'use client';

import { useEffect, useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { SCENE_CONFIG } from '@/config/scene.config';
import { buildCeilings } from '@/scene/architecture/geometry/buildCeilings';
import { buildWallShell } from '@/scene/architecture/geometry/buildWallShell';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

/**
 * The static architectural shell: every wall run merged into plaster / concrete /
 * shadow-gap-reveal meshes and every ceiling slab into one mesh (4 draw calls total),
 * plus fixed physics colliders that match the solid wall spans.
 */
export function MuseumShell() {
  const { colors, materials } = SCENE_CONFIG;
  const { ceiling } = materials;
  const shell = useMemo(() => buildWallShell(), []);
  const ceilings = useMemo(() => buildCeilings(), []);

  useEffect(
    () => () => {
      shell.plaster.dispose();
      shell.concrete.dispose();
      shell.reveal.dispose();
      ceilings.dispose();
    },
    [shell, ceilings]
  );

  return (
    <group>
      <mesh geometry={shell.plaster} castShadow receiveShadow matrixAutoUpdate={false}>
        <SurfaceMaterial finish="plaster" />
      </mesh>
      <mesh geometry={shell.concrete} castShadow receiveShadow matrixAutoUpdate={false}>
        <SurfaceMaterial finish="concrete" />
      </mesh>
      <mesh geometry={shell.reveal} receiveShadow matrixAutoUpdate={false}>
        <meshStandardMaterial color={colors.reveal} roughness={0.9} />
      </mesh>
      <mesh geometry={ceilings} castShadow receiveShadow matrixAutoUpdate={false}>
        <SurfaceMaterial
          finish="plaster"
          color={colors.ceiling}
          useAlbedo={false}
          normalScale={ceiling.normalScale}
          envMapIntensity={ceiling.envMapIntensity}
          emissive={ceiling.bounce}
          emissiveIntensity={ceiling.bounceIntensity}
        />
      </mesh>

      <RigidBody type="fixed" colliders={false}>
        {shell.colliders.map((c) => (
          <CuboidCollider key={c.key} args={c.halfExtents} position={c.position} />
        ))}
      </RigidBody>
    </group>
  );
}
