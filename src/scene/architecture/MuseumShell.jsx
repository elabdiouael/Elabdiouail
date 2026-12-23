'use client';

import { useEffect, useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { bakeTag, SHELL_NAMES } from '@/baking/bakeRegistry';
import { SCENE_CONFIG } from '@/config/scene.config';
import { buildCeilings } from '@/scene/architecture/geometry/buildCeilings';
import { buildWallShell } from '@/scene/architecture/geometry/buildWallShell';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';

const WC = bakeTag('walls_ceilings');
const HALL = bakeTag('cinema');

/** Painted ceiling: damped IBL (down-facing normals would sample the HDRI ground) + faint bounce. */
function CeilingMaterial({ color, bounce }) {
  const { ceiling } = SCENE_CONFIG.materials;
  return (
    <SurfaceMaterial
      finish="plaster"
      color={color}
      useAlbedo={false}
      normalScale={ceiling.normalScale}
      envMapIntensity={ceiling.envMapIntensity}
      emissive={bounce}
      emissiveIntensity={ceiling.bounceIntensity}
      gi
    />
  );
}

/**
 * The static architectural shell: wall runs merged per finish (plaster / warm
 * concrete / charcoal) + shadow-gap reveal, ceilings merged per tone (light / dark
 * cinema), i.e. 6 draw calls, plus fixed colliders matching the solid wall spans.
 */
export function MuseumShell() {
  const { colors, materials, renderOrder } = SCENE_CONFIG;
  const shell = useMemo(() => buildWallShell(), []);
  const ceilings = useMemo(() => buildCeilings(), []);

  useEffect(
    () => () => {
      Object.values(shell.finishes).forEach((g) => g.dispose());
      shell.reveal.dispose();
      ceilings.light.dispose();
      ceilings.dark.dispose();
    },
    [shell, ceilings]
  );

  return (
    <group>
      {Object.entries(shell.finishes).map(([finish, geometry]) => (
        <mesh renderOrder={renderOrder.shell} key={finish} name={SHELL_NAMES.wall(finish)} userData={finish === 'charcoal' ? HALL : WC} geometry={geometry} castShadow receiveShadow matrixAutoUpdate={false}>
          <SurfaceMaterial finish={finish} gi />
        </mesh>
      ))}
      <mesh name={SHELL_NAMES.reveal} geometry={shell.reveal} matrixAutoUpdate={false}>
        <meshBasicMaterial color={colors.reveal} />
      </mesh>
      <mesh renderOrder={renderOrder.shell} name={SHELL_NAMES.ceiling('light')} userData={WC} geometry={ceilings.light} castShadow receiveShadow matrixAutoUpdate={false}>
        <CeilingMaterial color={colors.ceiling} bounce={materials.ceiling.bounce} />
      </mesh>
      <mesh renderOrder={renderOrder.shell} name={SHELL_NAMES.ceiling('dark')} userData={HALL} geometry={ceilings.dark} castShadow receiveShadow matrixAutoUpdate={false}>
        <CeilingMaterial color={colors.ceilingDark} bounce={materials.ceiling.bounceDark} />
      </mesh>

      <RigidBody type="fixed" colliders={false}>
        {shell.colliders.map((c) => (
          <CuboidCollider key={c.key} args={c.halfExtents} position={c.position} />
        ))}
      </RigidBody>
    </group>
  );
}
