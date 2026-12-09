'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ATMOSPHERE } from '@/config/atmosphere.config';
import { MUSEUM } from '@/config/museum.config';
import { SurfaceMaterial } from '@/scene/materials/SurfaceMaterial';
import { freezeMatrix } from '@/utils/freezeMatrix';
import { getGravelTextures, getRippleNormal } from './courtyardTextures';

const STONE = [0.62, 0.06, 0.44];

/** Raked basalt gravel, travertine stepping stones and a dark reflective water strip. */
export function ZenGround() {
  const c = MUSEUM.courtyard;
  const cfg = ATMOSPHERE.courtyard;
  const w = c.x[1] - c.x[0] + 0.6;
  const d = c.z[1] - c.z[0] + 0.6;
  const cz = (c.z[0] + c.z[1]) / 2;
  const stonesRef = useRef(null);

  const gravel = useMemo(() => {
    const { map, bumpMap } = getGravelTextures();
    [map, bumpMap].forEach((t) => t.repeat.set(w / cfg.gravel.tile, d / cfg.gravel.tile));
    return { map, bumpMap };
  }, [w, d, cfg.gravel.tile]);

  const water = c.water;
  const ww = water.x[1] - water.x[0];
  const wd = water.z[1] - water.z[0];
  const ripple = useMemo(() => {
    const t = getRippleNormal();
    t.repeat.set(ww / cfg.water.rippleTile, wd / cfg.water.rippleTile);
    return t;
  }, [ww, wd, cfg.water.rippleTile]);

  const waterRef = useRef(null);
  useFrame((_, dt) => {
    const map = waterRef.current?.normalMap;
    if (!map) return;
    map.offset.x += cfg.water.rippleSpeed[0] * dt;
    map.offset.y += cfg.water.rippleSpeed[1] * dt;
  });

  useLayoutEffect(() => {
    const mesh = stonesRef.current;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    c.steppingStones.forEach(([x, z, rot], i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot);
      m.compose(new THREE.Vector3(x, c.groundY + STONE[1] / 2 - 0.02, z), q, new THREE.Vector3(1, 1, 1));
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [c]);

  const k = cfg.water.coping;
  const top = water.y + 0.03;
  const copingH = top - c.groundY;
  const wcx = (water.x[0] + water.x[1]) / 2;
  const wcz = (water.z[0] + water.z[1]) / 2;
  const coping = [
    [[wcx, wcz - wd / 2 - k / 2], [ww + 2 * k, k]],
    [[wcx, wcz + wd / 2 + k / 2], [ww + 2 * k, k]],
    [[water.x[0] - k / 2, wcz], [k, wd]],
    [[water.x[1] + k / 2, wcz], [k, wd]],
  ];

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, c.groundY, cz]} receiveShadow matrixAutoUpdate={false} onUpdate={freezeMatrix}>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial color="#ffffff" map={gravel.map} bumpMap={gravel.bumpMap} bumpScale={cfg.gravel.bumpScale} roughness={cfg.gravel.roughness} envMapIntensity={0.35} />
      </mesh>
      <instancedMesh ref={stonesRef} args={[undefined, undefined, c.steppingStones.length]} receiveShadow castShadow>
        <boxGeometry args={STONE} />
        <SurfaceMaterial finish="stone" color={cfg.stoneColor} roughness={0.78} />
      </instancedMesh>
      {coping.map(([[x, z], [sx, sz]]) => (
        <mesh key={`${x}:${z}`} position={[x, c.groundY + copingH / 2, z]} receiveShadow matrixAutoUpdate={false} onUpdate={freezeMatrix}>
          <boxGeometry args={[sx, copingH, sz]} />
          <SurfaceMaterial finish="stone" color={cfg.copingColor} roughness={0.5} />
        </mesh>
      ))}
      <mesh rotation-x={-Math.PI / 2} position={[wcx, water.y, wcz]} matrixAutoUpdate={false} onUpdate={freezeMatrix}>
        <planeGeometry args={[ww, wd]} />
        <meshStandardMaterial ref={waterRef} color={cfg.water.color} roughness={cfg.water.roughness} metalness={0.1} envMapIntensity={cfg.water.envMapIntensity}
          normalMap={ripple} normalScale={[cfg.water.normalScale, cfg.water.normalScale]} />
      </mesh>
    </group>
  );
}
