'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { MUSEUM } from '@/config/museum.config';

/**
 * Ceiling realism details as two instanced draws: a dark perimeter shadow gap
 * where every ceiling meets its walls, and linear ventilation slots with a slim
 * satin frame.
 */
function buildParts() {
  const { zones, skylights, wallThickness: T, ceilingDetail: cd } = MUSEUM;
  const g = cd.gap;
  const inset = T / 2 + g.width / 2;
  const gaps = Object.entries(zones).flatMap(([key, z]) => {
    if (key === 'lounge') return []; // the oak soffit already reads as a floating plane
    const slot = skylights.find((s) => s.zone === key && s.x[0] <= z.x[0] + T / 2 + 0.01); // the light slot replaces the west gap
    const y = z.h - g.depth / 2 + 0.001;
    const w = z.x[1] - z.x[0] - T;
    const d = z.z[1] - z.z[0] - T;
    const cx = (z.x[0] + z.x[1]) / 2;
    const cz = (z.z[0] + z.z[1]) / 2;
    return [
      { pos: [cx, y, z.z[0] + inset], size: [w, g.depth, g.width] },
      { pos: [cx, y, z.z[1] - inset], size: [w, g.depth, g.width] },
      ...(slot ? [] : [{ pos: [z.x[0] + inset, y, cz], size: [g.width, g.depth, d] }]),
      { pos: [z.x[1] - inset, y, cz], size: [g.width, g.depth, d] },
    ];
  });
  const frames = [];
  cd.vents.forEach((v) => {
    const y = zones[v.zone].h - g.depth / 2 + 0.001;
    const along = v.axis === 'z';
    const slot = along ? [cd.vent.width, g.depth, v.length] : [v.length, g.depth, cd.vent.width];
    gaps.push({ pos: [v.x, y - 0.0005, v.z], size: slot });
    const f = 0.018;
    frames.push({ pos: [v.x, y, v.z], size: along ? [cd.vent.width + f * 2, g.depth * 0.6, v.length + f * 2] : [v.length + f * 2, g.depth * 0.6, cd.vent.width + f * 2] });
  });
  return { gaps, frames };
}

export function CeilingDetails() {
  const cd = MUSEUM.ceilingDetail;
  const parts = useMemo(() => buildParts(), []);
  const gapRef = useRef(null);
  const frameRef = useRef(null);
  const res = useMemo(() => ({
    geometry: new THREE.BoxGeometry(1, 1, 1),
    gap: new THREE.MeshStandardMaterial({ color: cd.gap.color, roughness: 0.95 }),
    frame: new THREE.MeshStandardMaterial({ color: cd.vent.frame, metalness: 0.6, roughness: 0.45 }),
  }), [cd]);
  useEffect(() => () => Object.values(res).forEach((r) => r.dispose()), [res]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    [[gapRef.current, parts.gaps], [frameRef.current, parts.frames]].forEach(([mesh, list]) => {
      if (!mesh) return;
      list.forEach((p, i) => mesh.setMatrixAt(i, m.compose(new THREE.Vector3(...p.pos), q, new THREE.Vector3(...p.size))));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    });
  }, [parts]);

  return (
    <group>
      {parts.frames.length > 0 && <instancedMesh ref={frameRef} args={[res.geometry, res.frame, parts.frames.length]} raycast={() => null} />}
      <instancedMesh ref={gapRef} args={[res.geometry, res.gap, parts.gaps.length]} raycast={() => null} />
    </group>
  );
}
