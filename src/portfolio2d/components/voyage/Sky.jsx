'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { LAST, STOPS } from '@/portfolio2d/components/voyage/path';
import { crossing, THROUGH } from '@/portfolio2d/components/voyage/crossing/crossingState';
import { skyFragment, skyVertex } from '@/portfolio2d/components/voyage/skyShader';

const SKIES = STOPS.map((s) => ({ colors: s.sky.map((c) => new THREE.Color(c)), sun: new THREE.Vector3(...s.sun).normalize() }));

function Layer({ ahead }) {
  const mesh = useRef(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(2, 2), []);
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: skyVertex, fragmentShader: skyFragment, depthTest: false, depthWrite: false, toneMapped: false,
    stencilWrite: true, stencilRef: THROUGH, stencilFunc: ahead ? THREE.EqualStencilFunc : THREE.NotEqualStencilFunc,
    uniforms: {
      uSky: { value: [0, 1, 2].map(() => new THREE.Color()) }, uSun: { value: new THREE.Vector3() }, uDrift: { value: new THREE.Vector2() },
      uAspect: { value: 1 }, uTime: { value: 0 }, uWarp: { value: 0 },
    },
  }), [ahead]);
  useEffect(() => () => {
    geometry.dispose();
    material.dispose();
  }, [geometry, material]);

  useFrame(({ clock, size, camera }) => {
    const { from, open, through } = crossing;
    mesh.current.visible = !ahead || (open > 0.5 && !through);
    if (!mesh.current.visible) return;
    const stop = Math.min(LAST, from + (ahead || through ? 1 : 0));
    const u = mesh.current.material.uniforms;
    u.uSky.value.forEach((c, i) => c.copy(SKIES[stop].colors[i]));
    u.uSun.value.copy(SKIES[stop].sun);
    u.uDrift.value.set(camera.position.x * 0.02 + stop * 3.1, stop * 0.9 + camera.position.y * 0.02);
    u.uAspect.value = size.width / size.height;
    u.uTime.value = clock.elapsedTime;
    u.uWarp.value = stageState.warp;
  });
  return <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} renderOrder={-100} />;
}

/**
 * The colour of space: the sky of the world you leave, and, inside the last frame, the sky of the
 * next one. Each pixel belongs to one of them, so two skies cost no more than one.
 */
export function Sky() {
  return (
    <>
      <Layer ahead={false} />
      <Layer ahead />
    </>
  );
}
