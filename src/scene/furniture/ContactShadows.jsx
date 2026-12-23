'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { FURNITURE } from '@/config/furniture.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { getContactShadowTexture } from '@/scene/furniture/contactShadowTexture';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

/** Footprints (x, z, width, depth, rotY) of everything that sits on the floor. */
function footprints() {
  const { reception, skills } = SCENE_CONFIG;
  const list = [
    ...FURNITURE.models.filter((m) => m.shadow).map((m) => [m.pos[0], m.pos[2], m.shadow[0], m.shadow[1], m.rotY]),
    ...FURNITURE.plinths.map((p) => [p.pos[0], p.pos[2], p.size[0] + 0.3, p.size[2] + 0.3, 0]),
    [reception.position[0], reception.position[2], reception.w + 0.45, reception.d + 0.45, 0],
    [skills.position[0], skills.position[2], skills.w + 0.4, skills.d + 0.4, 0],
    [FURNITURE.nook.table.pos[0], FURNITURE.nook.table.pos[2], 0.75, 0.75, 0],
    [FURNITURE.vignette.console.pos[0], FURNITURE.vignette.console.pos[2], FURNITURE.vignette.console.size[0] + 0.3, FURNITURE.vignette.console.size[2] + 0.3, 0],
    [FURNITURE.vignette.lamp.pos[0], FURNITURE.vignette.lamp.pos[2], 0.45, 0.45, 0],
  ];
  return list;
}

const isOnRug = ([x, z]) =>
  FURNITURE.rugs.some((r) => Math.abs(x - r.center[0]) < r.size[0] / 2 && Math.abs(z - r.center[1]) < r.size[1] / 2);

/** Decal height: just above a rug when the footprint stands on one, else just above the floor. */
function decalY(at, baseY) {
  return isOnRug(at) ? FURNITURE.rugThickness + baseY : baseY;
}

/**
 * Baked soft contact-shadow decals (y = 3 mm) under sofas, plinths, planters and
 * furniture — instant grounding at the cost of ONE instanced, depth-write-free draw.
 */
export function ContactShadows() {
  const cfg = SCENE_CONFIG.contactShadow;
  const baked = useLightingStore(selectBakedActive);
  // Lightmapped floors carry path-traced contact shadows; only the rugs still need decals.
  const items = useMemo(() => footprints().filter((f) => !baked || isOnRug(f)), [baked]);
  const ref = useRef(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), []);
  const material = useMemo(
    () => new THREE.MeshBasicMaterial({ map: getContactShadowTexture(cfg.textureSize), transparent: true, opacity: cfg.opacity, depthWrite: false, toneMapped: false }),
    [cfg]
  );

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    items.forEach(([x, z, w, d, ry], i) => {
      q.setFromAxisAngle(up, ry);
      ref.current.setMatrixAt(i, m.compose(new THREE.Vector3(x, decalY([x, z], cfg.y), z), q, new THREE.Vector3(w, 1, d)));
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.computeBoundingSphere();
  }, [items, cfg]);
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);

  return <instancedMesh key={items.length} ref={ref} args={[geometry, material, items.length]} renderOrder={1} raycast={() => null} />;
}
