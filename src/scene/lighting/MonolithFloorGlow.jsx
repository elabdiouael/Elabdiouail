'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { FURNITURE } from '@/config/furniture.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getSoftRectGlowTexture } from '@/scene/lighting/lightTextures';

/** Footprints [x, z, w, d] of every toe-kick-lit desk, monolith and plinth. */
function glowFootprints() {
  const { reception: r, skills: k } = SCENE_CONFIG;
  return [
    [r.position[0], r.position[2], r.w, r.d],
    [k.position[0], k.position[2], k.w, k.d],
    ...FURNITURE.plinths.map((p) => [p.pos[0], p.pos[2], p.size[0], p.size[2]]),
  ];
}

/** Warm 2700K LED toe-kick spill washing the stone floor: ONE instanced additive decal draw. */
export function MonolithFloorGlow() {
  const { floorGlow: g, toeInset } = SCENE_CONFIG.grounding;
  const items = useMemo(() => glowFootprints(), []);
  const ref = useRef(null);
  const res = useMemo(() => ({
    geometry: new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    material: new THREE.MeshBasicMaterial({
      color: g.color, map: getSoftRectGlowTexture(g.textureSize), transparent: true, opacity: g.opacity,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3,
    }),
  }), [g]);
  useEffect(() => () => { res.geometry.dispose(); res.material.dispose(); }, [res]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    items.forEach(([x, z, w, d], i) => {
      // Texture rectangle fills ~64% of the plane: size the plane so its core matches the toe-kick.
      const sx = (w - toeInset * 2 + g.spread) / 0.64;
      const sz = (d - toeInset * 2 + g.spread) / 0.64;
      ref.current.setMatrixAt(i, m.compose(new THREE.Vector3(x, 0.004, z), new THREE.Quaternion(), new THREE.Vector3(sx, 1, sz)));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [items, g, toeInset]);

  return <instancedMesh ref={ref} args={[res.geometry, res.material, items.length]} renderOrder={1} raycast={() => null} />;
}
