'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { DECOR } from '@/config/decor.config';
import { MUSEUM } from '@/config/museum.config';
import { SCENE_CONFIG } from '@/config/scene.config';
import { CV_HEADER_EXHIBIT, PROJECTS, TIMELINE_EXHIBITS } from '@/data/exhibitRegistry';
import { facingNormal, wallMount } from '@/data/placements';
import { getWallWashTexture } from '@/scene/lighting/lightTextures';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { cinemaMood } from './cinemaMood';
import { MOOD_CONFIG } from '@/config/mood.config';
import { moodState } from '@/lib/moodState';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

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
  return [...PROJECTS.filter((p) => !p.hero), CV_HEADER_EXHIBIT, ...TIMELINE_EXHIBITS, ...art].map((e) => {
    const n = facingNormal(e.rotation);
    const size = e.kind === 'art' ? { w: e.w + sizes.art.pad, h: sizes.art.h, offsetY: sizes.art.offsetY } : sizes[e.kind];
    const back = LIFT - surfaceOffset(e);
    const pos = new THREE.Vector3(e.position[0] + n[0] * back, e.position[1] + size.offsetY, e.position[2] + n[2] * back);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, e.rotation[1], 0));
    const matrix = new THREE.Matrix4().compose(pos, q, new THREE.Vector3(size.w, size.h, 1));
    return { matrix, cinema: MUSEUM.cinemaZones.includes(zoneAt(pos.x, pos.z)), prop: Boolean(e.slats) || e.kind === 'cvHeader' };
  });
}

const tint = new THREE.Color();

/**
 * Baked warm (~2900K) track-light pools grazing down the walls behind every
 * screen, CV header and plaque: one additive instanced draw call that replaces
 * a dozen per-pixel SpotLights.
 */
export function WallWashDecals() {
  const cfg = LIGHTING_CONFIG.wallWash;
  const baked = useLightingStore(selectBakedActive);
  // The lightmaps hold the pools on walls; only slats and stone panels still need a decal.
  const decals = useMemo(() => buildDecals().filter((d) => !baked || d.prop), [baked]);
  const ref = useRef(null);
  const applied = useRef(-1);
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
    decals.forEach((d, i) => {
      mesh.setMatrixAt(i, d.matrix);
      mesh.setColorAt(i, tint.setScalar(1));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    applied.current = -1;
  }, [decals]);

  // Seated in the cinema: the perimeter wall-wash dims so the screens dominate.
  useFrame(() => {
    const mesh = ref.current;
    const level = Math.round(cinemaMood.level * 100) / 100;
    const glow = 1 + Math.round(moodState.glow * 100) / 100 * MOOD_CONFIG.glowBoost.wallWash;
    const key = level * 1000 + glow;
    if (!mesh || key === applied.current) return;
    applied.current = key;
    decals.forEach((d, i) => mesh.setColorAt(i, tint.setScalar(glow * (d.cinema ? 1 - level : 1))));
    mesh.instanceColor.needsUpdate = true;
  });
  useLayoutEffect(
    () => () => {
      res.geometry.dispose();
      res.material.dispose();
    },
    [res]
  );

  return <instancedMesh key={decals.length} ref={ref} args={[res.geometry, res.material, decals.length]} renderOrder={1} raycast={() => null} matrixAutoUpdate={false} />;
}
