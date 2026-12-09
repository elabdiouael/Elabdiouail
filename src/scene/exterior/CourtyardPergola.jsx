'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ATMOSPHERE } from '@/config/atmosphere.config';
import { MUSEUM } from '@/config/museum.config';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { boxProjectUVs } from '@/utils/boxProjectUVs';

/** Boxes (center, size) for the pergola's dark steel frame and cedar slats. */
function pergolaParts(p, groundY) {
  const w = p.x[1] - p.x[0];
  const d = p.z[1] - p.z[0];
  const cx = (p.x[0] + p.x[1]) / 2;
  const cz = (p.z[0] + p.z[1]) / 2;
  const [bw, bh] = p.beam;
  const frame = [
    ...p.x.map((x) => ({ pos: [x, p.y, cz], size: [bw, bh, d + bw] })),
    { pos: [cx, p.y, p.z[0]], size: [w + bw, bh, bw] },
    ...p.posts.map(([x, z]) => ({ pos: [x, (groundY + p.y) / 2, z], size: [bw, p.y - groundY, bw] })),
  ];
  const slats = [];
  for (let z = p.z[0] + p.slatPitch / 2; z < p.z[1]; z += p.slatPitch) {
    slats.push({ pos: [cx, p.y + bh / 2 + p.slat[1] / 2, z], size: [w + 0.3, p.slat[1], p.slat[0]] });
  }
  return { frame, slats };
}

/** Slatted cedar pergola off the lounge glazing: casts striped sun shadows across gravel and water. */
export function CourtyardPergola() {
  const c = MUSEUM.courtyard;
  const parts = useMemo(() => pergolaParts(c.pergola, c.groundY), [c]);
  const frameRef = useRef(null);
  const slatsRef = useRef(null);
  const geo = useMemo(() => ({ box: new THREE.BoxGeometry(1, 1, 1), slat: boxProjectUVs(new THREE.BoxGeometry(1, 1, 1), 0.25) }), []);
  useEffect(() => () => Object.values(geo).forEach((g) => g.dispose()), [geo]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    [[frameRef.current, parts.frame], [slatsRef.current, parts.slats]].forEach(([mesh, list]) => {
      list.forEach((b, i) => mesh.setMatrixAt(i, m.compose(new THREE.Vector3(...b.pos), q, new THREE.Vector3(...b.size))));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    });
  }, [parts]);

  return (
    <group>
      <instancedMesh ref={frameRef} args={[geo.box, undefined, parts.frame.length]} castShadow receiveShadow>
        <meshStandardMaterial color="#1d1f23" metalness={0.7} roughness={0.42} />
      </instancedMesh>
      <instancedMesh ref={slatsRef} args={[geo.slat, undefined, parts.slats.length]} castShadow receiveShadow>
        <SurfaceMaterial finish="oak" color={ATMOSPHERE.courtyard.cedarColor} />
      </instancedMesh>
    </group>
  );
}
