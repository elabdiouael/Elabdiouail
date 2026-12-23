'use client';

import { useEffect, useMemo } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { bakeTag, SHELL_NAMES } from '@/baking/bakeRegistry';
import { CINEMA } from '@/config/cinema.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { buildHallShell, HALL, tierBoxes } from './geometry/buildHallShell';

const TAG = bakeTag('cinema');
const FINISH = { tiers: 'carpet', panels: 'acoustic', timber: 'timber', raft: 'charcoal' };
const COLOR = { raft: CINEMA.colors.raft };
const RAMP_THICKNESS = 0.1;

const boxCollider = ([min, max], key) => (
  <CuboidCollider key={key} args={min.map((v, i) => (max[i] - v) / 2)} position={min.map((v, i) => (v + max[i]) / 2)} />
);

/** Invisible ramps from the side aisles up to every platform, so nobody has to jump. */
function rampProps() {
  const { x, rows, rampRun } = CINEMA.tiers;
  return rows.flatMap((r) =>
    [-1, 1].map((side) => {
      const angle = Math.atan2(r.h, rampRun);
      const length = Math.hypot(r.h, rampRun);
      const edge = side < 0 ? x[0] : x[1];
      const drop = (RAMP_THICKNESS / 2) / Math.cos(angle);
      return {
        key: `ramp${r.h}${side}`,
        args: [length / 2, RAMP_THICKNESS / 2, (r.z[1] - r.z[0]) / 2],
        position: [edge + (side * rampRun) / 2, r.h / 2 - drop, (r.z[0] + r.z[1]) / 2],
        rotation: [0, 0, -side * angle],
      };
    }),
  );
}

/** Stepped platforms, acoustic side panels, stage and ceiling raft (all lightmapped) + colliders. */
export function CinemaShell() {
  const { stage } = CINEMA;
  const parts = useMemo(() => buildHallShell(), []);
  const ramps = useMemo(() => rampProps(), []);
  useEffect(() => () => Object.values(parts).forEach((g) => g.dispose()), [parts]);

  return (
    <group>
      {Object.entries(parts).map(([part, geometry]) => (
        <mesh renderOrder={SCENE_CONFIG.renderOrder.shell} key={part} name={SHELL_NAMES.hall(part)} userData={TAG} geometry={geometry} receiveShadow matrixAutoUpdate={false}>
          <SurfaceMaterial finish={FINISH[part]} color={COLOR[part]} gi />
        </mesh>
      ))}
      <RigidBody type="fixed" colliders={false}>
        {tierBoxes().slice(0, CINEMA.tiers.rows.length).map((b, i) => boxCollider(b, `tier${i}`))}
        {ramps.map(({ key, ...ramp }) => <CuboidCollider key={key} {...ramp} />)}
        {boxCollider([[stage.x[0], 0, HALL.z[0]], [stage.x[1], 1, HALL.z[0] + stage.depth]], 'stage')}
      </RigidBody>
    </group>
  );
}
