'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { attachFilmSpill } from './filmSpillChunk';
import { buildSeat } from './geometry/buildSeat';
import { buildSeatLayout, SEAT_ROT_Y } from './geometry/seatLayout';
import { useMaterialPatch } from './useMaterialPatch';

/** Every velvet recliner of the auditorium in three instanced draws, plus one collider per row. */
export function CinemaSeats() {
  const { seats, colors } = CINEMA;
  const layout = useMemo(() => buildSeatLayout(), []);
  const parts = useMemo(() => buildSeat(seats.size), [seats.size]);
  const refs = useRef({});
  const velvetRef = useMaterialPatch(attachFilmSpill);
  const trimRef = useMaterialPatch(attachFilmSpill);
  const glow = useMemo(() => new THREE.Color(seats.cupGlow.color).multiplyScalar(seats.cupGlow.intensity), [seats.cupGlow]);
  useEffect(() => () => Object.values(parts).forEach((g) => g.dispose()), [parts]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), SEAT_ROT_Y);
    const one = new THREE.Vector3(1, 1, 1);
    Object.values(refs.current).forEach((mesh) => {
      layout.forEach((s, i) => mesh.setMatrixAt(i, m.compose(new THREE.Vector3(s.x, s.y, s.z), q, one)));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    });
  }, [layout]);

  const part = (key, material) => (
    <instancedMesh ref={(m) => { if (m) refs.current[key] = m; }} args={[parts[key], undefined, layout.length]} raycast={() => null}>
      {material}
    </instancedMesh>
  );
  const rowWidth = seats.perRow * seats.pitch;
  return (
    <group>
      {part('velvet', <SurfaceMaterial finish="velvet" vertexColors materialRef={velvetRef} />)}
      {part('trim', <meshStandardMaterial ref={trimRef} color={colors.trim} roughness={0.55} metalness={0.2} vertexColors envMapIntensity={0.4} />)}
      {part('glow', <meshBasicMaterial color={glow} toneMapped={false} />)}
      <RigidBody type="fixed" colliders={false}>
        {seats.rows.map((r) => (
          <CuboidCollider key={r.z} args={[rowWidth / 2, seats.collider.halfHeight, seats.collider.halfDepth]} position={[seats.centerX, r.y + seats.collider.halfHeight, r.z]} />
        ))}
      </RigidBody>
    </group>
  );
}
