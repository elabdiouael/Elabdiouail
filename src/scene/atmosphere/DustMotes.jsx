'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { useQualityPreset } from '@/hooks/useQualityPreset';

/** Deterministic pseudo-random in [0,1) so the particle layout is pure & stable. */
function rand(i, salt) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uAmp;
  attribute float aSeed;
  varying float vTwinkle;
  void main() {
    vec3 p = position;
    float t = uTime + aSeed * 40.0;
    p += vec3(sin(t * 0.37 + aSeed * 6.0), sin(t * 0.23 + aSeed * 3.0) * 0.6, cos(t * 0.31 + aSeed * 9.0)) * uAmp;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (300.0 / -mv.z);
    vTwinkle = 0.55 + 0.45 * sin(t * 1.3);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vTwinkle;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float soft = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, soft * soft * uOpacity * vTwinkle);
  #include <colorspace_fragment>
  }
`;

/** Ultra-subtle floating dust drifting inside the sunlit air (GPU-animated, zero CPU per particle). */
export function DustMotes() {
  const { dust } = LIGHTING_CONFIG;
  const { dustCount } = useQualityPreset();

  const geometry = useMemo(() => {
    const positions = new Float32Array(dustCount * 3);
    const seeds = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i += 1) {
      const vol = dust.volumes[i % dust.volumes.length];
      for (let a = 0; a < 3; a += 1) {
        positions[i * 3 + a] = vol.center[a] + (rand(i, a + 1) - 0.5) * vol.size[a];
      }
      seeds[i] = rand(i, 7);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    return geo;
  }, [dustCount, dust.volumes]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: dust.size },
          uAmp: { value: dust.driftAmplitude },
          uColor: { value: new THREE.Color(dust.color) },
          uOpacity: { value: dust.opacity },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [dust]
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const pointsRef = useRef(null);
  useFrame((_, delta) => {
    const pts = pointsRef.current;
    if (pts && !reducedMotion) pts.material.uniforms.uTime.value += delta * dust.driftSpeed * 10;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} raycast={() => null} frustumCulled={false} />;
}
