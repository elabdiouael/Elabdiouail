'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';
import { ATMOSPHERE } from '@/config/atmosphere.config';

const VERTEX = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww;
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform float uSunGlow;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 sky = mix(uHorizon, uZenith, pow(clamp(h, 0.0, 1.0), 0.55));
    sky = mix(uGround, sky, smoothstep(-0.08, 0.02, h));
    float sun = max(dot(d, normalize(uSunDir)), 0.0);
    sky += uSunColor * (pow(sun, 900.0) * 6.0 + pow(sun, 24.0) * uSunGlow);
    gl_FragColor = vec4(sky, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/**
 * Clean, luminous procedural daylight dome (decoupled from the IBL HDRI) so the
 * courtyard view through the glazing stays crisp — never a blurred, stretched HDRI.
 */
export function SkyDome() {
  const { sky } = ATMOSPHERE;
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        uniforms: {
          uZenith: { value: new THREE.Color(sky.zenith) },
          uHorizon: { value: new THREE.Color(sky.horizon) },
          uGround: { value: new THREE.Color(sky.ground) },
          uSunColor: { value: new THREE.Color(sky.sunColor) },
          uSunDir: { value: new THREE.Vector3(...LIGHTING_CONFIG.sun.direction).normalize() },
          uSunGlow: { value: sky.sunGlow },
        },
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
      }),
    [sky]
  );
  useEffect(() => () => material.dispose(), [material]);

  return (
    <mesh material={material} renderOrder={-1} frustumCulled={false} raycast={() => null}>
      <sphereGeometry args={[sky.radius, 48, 24]} />
    </mesh>
  );
}
