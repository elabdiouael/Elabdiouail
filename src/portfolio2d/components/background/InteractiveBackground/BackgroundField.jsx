'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useMoodStore } from '@/store/useMoodStore';
import { backgroundFragment, backgroundVertex } from '@/portfolio2d/components/background/InteractiveBackground/backgroundShader';
import { stageState } from '@/portfolio2d/components/background/InteractiveBackground/stageState';

const { moods, stage } = PORTFOLIO2D_CONFIG;
const KEYS = { uBg: '--p2-bg', uDeep: '--p2-bg-deep', uBlue: '--p2-red', uEmerald: '--p2-green', uBrass: '--p2-brass' };

/** Full-screen shader plane drawn behind the swarm (mood colors cross-fade in the shader uniforms). */
export function BackgroundField() {
  const mesh = useRef(null);
  const goal = useRef({});
  const stored = useMoodStore((s) => s.mood);
  const mood = PORTFOLIO2D_CONFIG.theme ?? stored;
  const geo = useMemo(() => new THREE.PlaneGeometry(2, 2), []);
  const mat = useMemo(() => {
    const b = stage.background;
    const uniforms = {
      uTime: { value: 0 }, uScroll: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) }, uPointerOn: { value: 0 },
      uLatticeScale: { value: b.latticeScale }, uReveal: { value: b.latticeReveal }, uBase: { value: b.latticeBase },
      uGrain: { value: b.grain }, uWarp: { value: b.warp }, uWash: { value: b.wash },
    };
    Object.keys(KEYS).forEach((k) => (uniforms[k] = { value: new THREE.Color(moods[PORTFOLIO2D_CONFIG.theme ?? 'golden'][KEYS[k]]) }));
    return new THREE.ShaderMaterial({ uniforms, vertexShader: backgroundVertex, fragmentShader: backgroundFragment, depthWrite: false, depthTest: false, toneMapped: false });
  }, []);

  useEffect(() => {
    goal.current = Object.fromEntries(Object.entries(KEYS).map(([k, css]) => [k, new THREE.Color(moods[mood][css])]));
  }, [mood]);

  useEffect(() => () => {
    geo.dispose();
    mat.dispose();
  }, [geo, mat]);

  useFrame((state, delta) => {
    const u = mesh.current.material.uniforms;
    const k = 1 - Math.exp(-Math.min(delta, 0.05) * 2.5);
    u.uTime.value = state.clock.elapsedTime;
    u.uScroll.value = stageState.progress;
    u.uRes.value.set(state.size.width, state.size.height);
    const p = stageState.pointer;
    u.uPointer.value.lerp({ x: p.x * 0.5 + 0.5, y: p.y * 0.5 + 0.5 }, k * 2);
    u.uPointerOn.value += ((p.active ? 1 : 0) - u.uPointerOn.value) * k;
    Object.entries(goal.current).forEach(([name, c]) => u[name].value.lerp(c, k));
  });

  return <mesh ref={mesh} geometry={geo} material={mat} frustumCulled={false} renderOrder={-1} />;
}
