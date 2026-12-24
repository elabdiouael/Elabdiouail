'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { LAST, STOPS } from '@/portfolio2d/components/voyage/path';
import { skyFragment, skyVertex } from '@/portfolio2d/components/voyage/skyShader';

const SKIES = STOPS.map((s) => ({ colors: s.sky.map((c) => new THREE.Color(c)), sun: new THREE.Vector3(...s.sun).normalize() }));

/** The colour of space, melting from one world's sky into the next. */
export function Sky() {
  const mesh = useRef(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(2, 2), []);
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: skyVertex, fragmentShader: skyFragment, depthTest: false, depthWrite: false, toneMapped: false,
    uniforms: {
      uSky: { value: [0, 1, 2].map(() => new THREE.Color()) }, uSun: { value: new THREE.Vector3() }, uDrift: { value: new THREE.Vector2() },
      uAspect: { value: 1 }, uTime: { value: 0 }, uWarp: { value: 0 },
    },
  }), []);
  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame(({ clock, size, camera }) => {
    const u = mesh.current.material.uniforms;
    const m = Math.min(Math.max(stageState.morph, 0), LAST);
    const a = SKIES[Math.floor(m)];
    const b = SKIES[Math.min(LAST, Math.floor(m) + 1)];
    const t = m - Math.floor(m);
    u.uSky.value.forEach((c, i) => c.lerpColors(a.colors[i], b.colors[i], t));
    u.uSun.value.lerpVectors(a.sun, b.sun, t);
    u.uDrift.value.set(camera.position.x * 0.02, m * 0.9 + camera.position.y * 0.02);
    u.uAspect.value = size.width / size.height;
    u.uTime.value = clock.elapsedTime;
    u.uWarp.value = stageState.warp;
  });
  return <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} renderOrder={-10} />;
}
