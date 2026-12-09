'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { MUSEUM } from '@/config/museum.config';

/** Twin brushed-brass floor guide lines connecting reception → CV wing → cinema (one draw). */
export function BrassInlays() {
  const c = MUSEUM.inlays;
  const ref = useRef(null);
  const items = useMemo(
    () =>
      c.runs.flatMap((r) =>
        [-1, 1].map((s) => {
          const len = r.to - r.from;
          const mid = (r.from + r.to) / 2;
          const off = r.at + (s * (c.gap + c.width)) / 2;
          return r.axis === 'x'
            ? { pos: [mid, c.height / 2, off], size: [len, c.height, c.width] }
            : { pos: [off, c.height / 2, mid], size: [c.width, c.height, len] };
        })
      ),
    [c]
  );
  const res = useMemo(() => ({
    geometry: new THREE.BoxGeometry(1, 1, 1),
    material: new THREE.MeshStandardMaterial({ color: c.color, metalness: 0.92, roughness: 0.32, envMapIntensity: 1.2 }),
  }), [c.color]);
  useEffect(() => () => { res.geometry.dispose(); res.material.dispose(); }, [res]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    items.forEach((it, i) => ref.current.setMatrixAt(i, m.compose(new THREE.Vector3(...it.pos), q, new THREE.Vector3(...it.size))));
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [items]);

  return <instancedMesh ref={ref} args={[res.geometry, res.material, items.length]} receiveShadow raycast={() => null} />;
}
