'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    // Soft vertical fade near both window origin and floor arrival
    float verticalFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
    // Edge-softening Fresnel so beam edges dissolve gently without harsh cone borders
    float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 1.75);
    float alpha = verticalFade * fresnel * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

export function VolumetricSunbeams() {
  const beamMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uColor: { value: new THREE.Color('#fff2d4') },
          uOpacity: { value: 0.055 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    []
  );

  const beams = [
    // Central Patio Skylight Daylight Shafts
    { pos: [-0.8, 3.1, -0.4], rot: [0.34, 0.12, 0.36], args: [1.5, 2.7, 6.4] },
    { pos: [1.2, 3.1, 0.9], rot: [0.34, 0.12, 0.36], args: [1.3, 2.4, 6.2] },
    // South & East Salon Window Sunbeams
    { pos: [3.2, 2.1, 8.6], rot: [0.22, 0.0, 0.62], args: [0.85, 1.7, 5.2] },
    { pos: [-0.4, 2.1, 9.8], rot: [-0.52, 0.0, 0.25], args: [1.1, 2.0, 4.8] },
  ];

  return (
    <group>
      {beams.map((b, idx) => (
        <mesh
          key={idx}
          position={b.pos}
          rotation={b.rot}
          material={beamMaterial}
          raycast={() => null}
        >
          <cylinderGeometry args={[b.args[0], b.args[1], b.args[2], 18, 1, true]} />
        </mesh>
      ))}
    </group>
  );
}
