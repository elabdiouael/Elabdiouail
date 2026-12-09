'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ATMOSPHERE } from '@/config/atmosphere.config';
import { MUSEUM } from '@/config/museum.config';
import { WorldBox } from '@/scene/architecture/WorldBox';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { boxProjectUVs } from '@/utils/boxProjectUVs';

const WALL_T = 0.3;

/** Warm plaster perimeter walls with a horizontal oiled-cedar privacy screen on the back wall. */
export function CourtyardEnclosure() {
  const c = MUSEUM.courtyard;
  const f = c.fence;
  const cfg = ATMOSPHERE.courtyard;
  const w = c.x[1] - c.x[0];
  const d = c.z[1] - c.z[0];
  const cz = (c.z[0] + c.z[1]) / 2;
  const h = c.wallHeight;
  const slatsRef = useRef(null);
  const pitch = f.slat + f.gap;
  const count = Math.floor((f.y[1] - f.y[0]) / pitch);
  const fenceW = w - 0.4;
  const slatGeo = useMemo(() => boxProjectUVs(new THREE.BoxGeometry(fenceW, f.slat, f.depth), 1), [fenceW, f.slat, f.depth]);
  useEffect(() => () => slatGeo.dispose(), [slatGeo]);

  useLayoutEffect(() => {
    const mesh = slatsRef.current;
    const m = new THREE.Matrix4();
    const tint = new THREE.Color();
    for (let i = 0; i < count; i += 1) {
      m.makeTranslation(0, c.groundY + f.y[0] + i * pitch + f.slat / 2, f.z + f.depth / 2);
      mesh.setMatrixAt(i, m);
      // Oiled cedar varies board to board: per-slat tone jitter (instance color).
      const j = 1 + (Math.sin(i * 91.7) * 0.5) * cfg.fenceJitter * 2;
      mesh.setColorAt(i, tint.set(cfg.cedarColor).multiplyScalar(j));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [count, pitch, c.groundY, f, cfg]);

  return (
    <group>
      <WorldBox args={[w + WALL_T * 2, h, WALL_T]} position={[0, c.groundY + h / 2, c.z[0] - WALL_T / 2]} tile={1} receiveShadow castShadow
        matrixAutoUpdate={false} onUpdate={(o) => o.updateMatrix()}>
        <SurfaceMaterial finish="plaster" color={cfg.wallColor} />
      </WorldBox>
      {[-1, 1].map((side) => (
        <WorldBox key={side} args={[WALL_T, h, d]} position={[side * (w / 2 + WALL_T / 2), c.groundY + h / 2, cz]} tile={1} receiveShadow castShadow
          matrixAutoUpdate={false} onUpdate={(o) => o.updateMatrix()}>
          <SurfaceMaterial finish="plaster" color={cfg.wallColor} />
        </WorldBox>
      ))}
      <instancedMesh ref={slatsRef} args={[slatGeo, undefined, count]} receiveShadow castShadow>
        <SurfaceMaterial finish="oak" color="#ffffff" />
      </instancedMesh>
    </group>
  );
}
