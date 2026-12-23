'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { buildFeltMatrices, buildSlatMatrices } from '@/scene/architecture/slatLayout';
import { ZoneGroup } from '@/scene/visibility/ZoneGroup';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { PBRMaterial } from '@/scene/materials/PBRMaterial';

/** Deterministic per-slat tone (sawn boards never match): 0..1 hash of the index. */
const tone = (i) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/** Instances grouped by the room they hang in: [{ zone, at, matrices }]. */
function byRoom(matrices) {
  const rooms = new Map();
  matrices.forEach((m) => {
    const at = [m.elements[12], m.elements[14]];
    const zone = zoneAt(...at) ?? 'outside';
    if (!rooms.has(zone)) rooms.set(zone, { zone, at, matrices: [] });
    rooms.get(zone).matrices.push(m);
  });
  return [...rooms.values()];
}

/** One room's boards in one instanced draw call; `toneRange` varies each board. */
function Boards({ matrices, toneRange, castShadow = false, children }) {
  const ref = useRef(null);
  const geometry = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useLayoutEffect(() => {
    const mesh = ref.current;
    const c = new THREE.Color();
    matrices.forEach((mat, i) => {
      mesh.setMatrixAt(i, mat);
      if (toneRange) mesh.setColorAt(i, c.setScalar(toneRange[0] + (toneRange[1] - toneRange[0]) * tone(i)));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [matrices, toneRange]);
  return (
    <instancedMesh ref={ref} args={[geometry, undefined, matrices.length]} castShadow={castShadow} receiveShadow>
      {children}
    </instancedMesh>
  );
}

/**
 * Every oak acoustic slat in the museum, one instanced draw call per room (culled with
 * it), plus the dark felt backing behind the slatted walls.
 */
export function OakSlats() {
  const { materials: m, colors } = SCENE_CONFIG;
  const slats = useMemo(() => byRoom(buildSlatMatrices()), []);
  const felt = useMemo(() => byRoom(buildFeltMatrices()), []);
  return (
    <>
      {slats.map((room) => (
        <ZoneGroup key={room.zone} at={room.at}>
          <Boards matrices={room.matrices} toneRange={m.oak.toneRange} castShadow>
            <PBRMaterial slot="oak" repeat={[0.12, 2.4]} color={colors.oak} roughness={m.oak.roughness} normalScale={m.oak.normalScale} />
          </Boards>
        </ZoneGroup>
      ))}
      {felt.map((room) => (
        <ZoneGroup key={room.zone} at={room.at}>
          <Boards matrices={room.matrices}>
            <meshStandardMaterial color={m.felt.color} roughness={m.felt.roughness} />
          </Boards>
        </ZoneGroup>
      ))}
    </>
  );
}
