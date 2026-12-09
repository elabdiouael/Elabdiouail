'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

/** Static jambs, head, threshold, overhead track and sensor bar for all doors (one draw call). */
export function DoorFrames({ layout, material }) {
  const ref = useRef(null);
  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const count = layout.reduce((n, d) => n + d.frameParts.length, 0);

  useLayoutEffect(() => {
    const mesh = ref.current;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    let i = 0;
    layout.forEach((door) => {
      door.frameParts.forEach((p) => {
        m.compose(new THREE.Vector3(...p.pos), q, new THREE.Vector3(...p.size)).premultiply(door.matrix);
        mesh.setMatrixAt(i++, m);
      });
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    return () => geo.dispose();
  }, [layout, geo]);

  return <instancedMesh ref={ref} args={[geo, material, count]} castShadow receiveShadow />;
}
