'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';

const VERTEX = /* glsl */ `
attribute float seed;
uniform float uTime;
uniform float uSize;
uniform float uTwinkle;
varying float vLevel;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  mv.z += 0.06; // whole sprite in front of the raft it is set into
  float big = pow(fract(seed * 91.7), 6.0);
  vLevel = (0.25 + 0.75 * fract(seed * 13.3)) * (1.0 - uTwinkle * (0.5 + 0.5 * sin(uTime * (0.4 + seed * 1.6) + seed * 40.0)));
  gl_PointSize = max(1.0, uSize * (0.6 + 1.4 * big) * projectionMatrix[1][1] * 540.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = /* glsl */ `
uniform vec3 uColor;
varying float vLevel;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(uColor * vLevel * (1.0 - smoothstep(0.2, 1.0, d)), 1.0);
  #include <colorspace_fragment>
}`;

/** Fibre-optic night sky set into the underside of the ceiling raft (one Points draw). */
export function StarCeiling() {
  const { raft } = CINEMA;
  const reduced = useReducedMotionRef();
  const points = useRef(null);
  const { geometry, material } = useMemo(() => {
    const { stars, x, z, y } = raft;
    const rand = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7 + stars.seed) * 43758.5453; return v - Math.floor(v); };
    const position = new Float32Array(stars.count * 3);
    const seed = new Float32Array(stars.count);
    for (let i = 0; i < stars.count; i += 1) {
      position.set([THREE.MathUtils.lerp(x[0] + 0.1, x[1] - 0.1, rand(i, 1)), y - 0.004, THREE.MathUtils.lerp(z[0] + 0.1, z[1] - 0.1, rand(i, 2))], i * 3);
      seed[i] = rand(i, 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(position, 3));
    geo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uSize: { value: stars.size }, uTwinkle: { value: stars.twinkle }, uColor: { value: new THREE.Color(stars.color).multiplyScalar(stars.brightness) } },
    });
    return { geometry: geo, material: mat };
  }, [raft]);
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  useFrame(({ clock }) => {
    if (!reduced.current) points.current.material.uniforms.uTime.value = clock.elapsedTime;
  });
  return <points ref={points} geometry={geometry} material={material} raycast={() => null} />;
}
