'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { stageState } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { buildShardGeometry, buildShardTextures } from '@/portfolio2d/components/background/ShardField/shardTextures';
import { shardFragment, shardVertex } from '@/portfolio2d/components/background/ShardField/shardShader';
import { formationXform, spinUniforms } from '@/portfolio2d/components/background/ShardField/shardXforms';

const { shards, sections } = PORTFOLIO2D_CONFIG;
const ORDER = sections.map((s) => s.formation);
const ray = new THREE.Vector3();
const tint = new THREE.Color();

/**
 * Thousands of glowing shards on the GPU that rebuild into a different
 * sculpture per chapter. All motion happens in the vertex shader; the CPU
 * only updates a dozen uniforms per frame.
 */
export function ShardField({ count, compact }) {
  const mat = useRef(null);
  const { posTex, dirTex, rowOf } = useMemo(() => buildShardTextures(count, shards.formations), [count]);
  const geo = useMemo(() => buildShardGeometry(count, shards.size), [count]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: shardVertex,
        fragmentShader: shardFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
        uniforms: {
          uPos: { value: posTex }, uDir: { value: dirTex },
          uRowA: { value: 0 }, uRowB: { value: 0 }, uMix: { value: 0 }, uTime: { value: 0 }, uChaos: { value: 0 },
          uStagger: { value: shards.morph.stagger }, uFly: { value: shards.morph.fly },
          uSpinA: { value: spinUniforms(shards.formations[ORDER[0]]) }, uSpinB: { value: spinUniforms(shards.formations[ORDER[0]]) },
          uXformA: { value: new THREE.Vector4(0, 0, 0, 1) }, uXformB: { value: new THREE.Vector4(0, 0, 0, 1) },
          uPointer: { value: new THREE.Vector3(99, 99, 0) }, uPointerOn: { value: 0 },
          uPointerR: { value: shards.pointer.radius }, uPointerPush: { value: shards.pointer.push },
          uShockPos: { value: new THREE.Vector3() }, uShockT: { value: -1 },
          uPal: { value: shards.palette.map((c) => new THREE.Color(c)) },
          uTint: { value: new THREE.Color() }, uTintAmt: { value: 0 },
          uGlow: { value: compact ? shards.glow.mobile : shards.glow.desktop },
        },
      }),
    [posTex, dirTex, compact],
  );

  useEffect(() => () => {
    geo.dispose();
    material.dispose();
    posTex.dispose();
    dirTex.dispose();
  }, [geo, material, posTex, dirTex]);

  useFrame(({ camera, clock, size }, delta) => {
    const u = mat.current.uniforms;
    const dt = Math.min(delta, 0.05);
    const m = Math.min(Math.max(stageState.morph, 0), ORDER.length - 1);
    const a = Math.floor(m);
    const b = Math.min(a + 1, ORDER.length - 1);
    const portrait = compact || size.width < size.height;
    u.uTime.value = clock.elapsedTime;
    u.uRowA.value = rowOf[ORDER[a]];
    u.uRowB.value = rowOf[ORDER[b]];
    u.uMix.value = m - a;
    u.uSpinA.value = spinUniforms(shards.formations[ORDER[a]]);
    u.uSpinB.value = spinUniforms(shards.formations[ORDER[b]]);
    u.uXformA.value.copy(formationXform(shards.formations[ORDER[a]], portrait));
    u.uXformB.value.copy(formationXform(shards.formations[ORDER[b]], portrait));
    u.uChaos.value += (stageState.chaos - u.uChaos.value) * (1 - Math.exp(-dt * shards.chaosDamp));

    const p = stageState.pointer;
    ray.set(p.x, p.y, 0.5).unproject(camera).sub(camera.position).normalize();
    const hit = ray.multiplyScalar(-camera.position.z / ray.z).add(camera.position);
    u.uPointer.value.lerp(hit, 1 - Math.exp(-dt * shards.pointer.damp));
    u.uPointerOn.value += ((p.active ? 1 : 0) - u.uPointerOn.value) * (1 - Math.exp(-dt * 4));

    const s = stageState.shock;
    ray.set(s.x, s.y, 0.5).unproject(camera).sub(camera.position).normalize();
    u.uShockPos.value.copy(ray.multiplyScalar(-camera.position.z / ray.z).add(camera.position));
    u.uShockT.value = performance.now() / 1000 - s.at;

    tint.set(stageState.tint.color);
    u.uTint.value.lerp(tint, 1 - Math.exp(-dt * 3));
    u.uTintAmt.value += (stageState.tint.amount - u.uTintAmt.value) * (1 - Math.exp(-dt * 3));
  });

  return <mesh geometry={geo} frustumCulled={false}><primitive object={material} ref={mat} attach="material" /></mesh>;
}
