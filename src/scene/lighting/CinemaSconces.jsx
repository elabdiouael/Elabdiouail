'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { wallMount } from '@/data/placements';
import { getWallWashTexture } from './lightTextures';
import { cinemaMood } from './cinemaMood';
import { MOOD_CONFIG } from '@/config/mood.config';
import { moodState } from '@/lib/moodState';
import { selectBakedActive, useLightingStore } from '@/store/useLightingStore';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _e = new THREE.Euler();
const _c = new THREE.Color();

/** Sconce mounts → { body, slots, washes } matrices (three instanced draws in total). */
function buildSconces(cfg) {
  const body = [];
  const washes = [];
  cfg.mounts.forEach(([wall, along, side]) => {
    const m = wallMount(wall, along, side, cfg.y, cfg.standoff);
    const ry = m.rotation[1];
    _q.setFromEuler(_e.set(0, ry, 0));
    body.push(new THREE.Matrix4().compose(_p.fromArray(m.position), _q, _s.set(1, 1, 1)));
    // Washes lie on the wall face itself, just proud of it.
    const n = [Math.sin(ry), Math.cos(ry)];
    const back = cfg.standoff - cfg.wash.gap;
    const wx = m.position[0] - n[0] * back;
    const wz = m.position[2] - n[1] * back;
    const half = cfg.wash.h / 2;
    // Down cone: texture scallop at the top → starts at the sconce, falls down.
    washes.push(new THREE.Matrix4().compose(_p.set(wx, cfg.y - cfg.height / 2 - half + 0.05, wz), _q, _s.set(cfg.wash.w, cfg.wash.h, 1)));
    // Up cone: the same pool flipped vertically.
    washes.push(new THREE.Matrix4().compose(_p.set(wx, cfg.y + cfg.height / 2 + half - 0.05, wz), _q, _s.set(cfg.wash.w, -cfg.wash.h * 0.8, 1)));
  });
  return { body, washes };
}

/**
 * Brushed-bronze up-down wall sconces for the cinema: glowing top/bottom slots
 * plus scalloped wall washes above and below each. Dims with the cinema mood.
 */
export function CinemaSconces() {
  const cfg = LIGHTING_CONFIG.sconces;
  const baked = useLightingStore(selectBakedActive);
  const { body, washes } = useMemo(() => buildSconces(cfg), [cfg]);
  const bodyRef = useRef(null);
  const slotRef = useRef(null);
  const washRef = useRef(null);
  const applied = useRef(-1);

  const res = useMemo(
    () => ({
      bodyGeo: new THREE.CylinderGeometry(cfg.radius, cfg.radius, cfg.height, 20).translate(0, 0, 0),
      slotGeo: new THREE.CylinderGeometry(cfg.radius * 0.82, cfg.radius * 0.82, cfg.height + 0.004, 20, 1, true),
      washGeo: new THREE.PlaneGeometry(1, 1),
      bodyMat: new THREE.MeshStandardMaterial({ color: cfg.bodyColor, metalness: 0.85, roughness: 0.38 }),
      slotMat: new THREE.MeshBasicMaterial({ color: new THREE.Color(cfg.slotColor).multiplyScalar(cfg.slotIntensity), toneMapped: false, side: THREE.BackSide }),
      washMat: new THREE.MeshBasicMaterial({
        map: getWallWashTexture(cfg.wash.textureSize),
        color: new THREE.Color(cfg.wash.color).multiplyScalar(cfg.wash.opacity),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        side: THREE.DoubleSide,
        fog: false,
      }),
    }),
    [cfg],
  );
  useEffect(() => () => Object.values(res).forEach((r) => r.dispose()), [res]);

  useLayoutEffect(() => {
    [
      [bodyRef.current, body],
      [slotRef.current, body],
      [washRef.current, washes],
    ].forEach(([mesh, list]) => {
      if (!mesh) return;
      list.forEach((m, i) => mesh.setMatrixAt(i, m));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    });
    applied.current = -1;
  }, [body, washes, baked]);

  useFrame(() => {
    const level = Math.round(cinemaMood.level * 100) / 100;
    const glow = Math.round(moodState.glow * 100) / 100;
    const key = level * 1000 + glow;
    if (key === applied.current) return;
    applied.current = key;
    const k = (1 - level) * (1 + glow * MOOD_CONFIG.glowBoost.sconce);
    res.washMat.color.set(cfg.wash.color).multiplyScalar(cfg.wash.opacity * k);
    res.slotMat.color.copy(_c.set(cfg.slotColor)).multiplyScalar(cfg.slotIntensity * (0.25 + 0.75 * k));
  });

  return (
    <group>
      <instancedMesh ref={bodyRef} args={[res.bodyGeo, res.bodyMat, body.length]} castShadow={false} receiveShadow />
      <instancedMesh ref={slotRef} args={[res.slotGeo, res.slotMat, body.length]} />
      {!baked && <instancedMesh ref={washRef} args={[res.washGeo, res.washMat, washes.length]} renderOrder={1} />}
    </group>
  );
}
