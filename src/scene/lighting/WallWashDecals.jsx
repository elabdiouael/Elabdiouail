'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { DECOR } from '@/config/decor.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { CV_HEADER_EXHIBIT, PROJECTS, TIMELINE_EXHIBITS } from '@/data/exhibitRegistry';
import { facingNormal, wallMount } from '@/data/placements';
import { getWallWashTexture } from '@/scene/lighting/lightTextures';

const LIFT = 0.004;

/** Distance from an exhibit's origin back to the surface its light pool falls on. */
function surfaceOffset(e) {
  const { station, cvHeader, timeline } = SCENE_CONFIG;
  if (e.kind === 'art') return 0;
  if (e.kind === 'project') return e.slats ? -(station.slats.standoff + station.slats.depth) : 0;
  // The CV pool falls on the dark-stone feature panel, not the wall behind it.
  return e.kind === 'cvHeader' ? cvHeader.panel.wallGap + cvHeader.panel.depth : timeline.standoff;
}

function buildDecals() {
  const { sizes } = LIGHTING_CONFIG.wallWash;
  const art = DECOR.artworks.map((a) => ({ ...wallMount(a.wall, a.along, a.side, a.y), kind: 'art', w: a.w }));
  return [...PROJECTS, CV_HEADER_EXHIBIT, ...TIMELINE_EXHIBITS, ...art].map((e) => {
    const n = facingNormal(e.rotation);
    const size = e.kind === 'art' ? { w: e.w + sizes.art.pad, h: sizes.art.h, offsetY: sizes.art.offsetY } : sizes[e.kind];
    const back = LIFT - surfaceOffset(e);
    const pos = new THREE.Vector3(e.position[0] + n[0] * back, e.position[1] + size.offsetY, e.position[2] + n[2] * back);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, e.rotation[1], 0));
    return new THREE.Matrix4().compose(pos, q, new THREE.Vector3(size.w, size.h, 1));
  });
}

/**
 * Baked warm (~2900K) track-light pools grazing down the walls behind every
 * screen, CV header and plaque: one additive instanced draw call that replaces
 * a dozen per-pixel SpotLights.
 */
export function WallWashDecals() {
  const cfg = LIGHTING_CONFIG.wallWash;
  const matrices = useMemo(() => buildDecals(), []);
  const ref = useRef(null);
  const res = useMemo(
    () => ({
      geometry: new THREE.PlaneGeometry(1, 1),
      material: new THREE.MeshBasicMaterial({
        map: getWallWashTexture(cfg.textureSize),
        color: new THREE.Color(cfg.color).multiplyScalar(cfg.opacity),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        fog: false,
      }),
    }),
    [cfg]
  );

  useLayoutEffect(() => {
    const mesh = ref.current;
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [matrices]);
  useLayoutEffect(
    () => () => {
      res.geometry.dispose();
      res.material.dispose();
    },
    [res]
  );

  return <instancedMesh ref={ref} args={[res.geometry, res.material, matrices.length]} renderOrder={1} raycast={() => null} matrixAutoUpdate={false} />;
}
