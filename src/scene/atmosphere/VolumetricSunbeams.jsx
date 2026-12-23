'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { LIGHTING_CONFIG } from '@/config/lighting.config';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vViewDepth;
  void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    vViewDepth = -mvPosition.z;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uFresnelPower;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vViewDepth;
  void main() {
    float verticalFade = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
    float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), uFresnelPower);
    // Fade out when the camera walks into the shaft (no flat additive wall in the face)
    float nearFade = smoothstep(0.4, 2.2, vViewDepth);
    gl_FragColor = vec4(uColor, verticalFade * fresnel * nearFade * uOpacity);
  #include <colorspace_fragment>
  }
`;

/** Orients a cylinder (default +Y axis) so it hangs from `top` along -sunDirection. */
function beamTransform(beam, dir) {
  const down = new THREE.Vector3(...dir).normalize().negate();
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), down);
  const center = new THREE.Vector3(...beam.top).addScaledVector(down, beam.length / 2);
  return { position: center.toArray(), quaternion: quat.toArray() };
}

/** Soft additive light shafts streaming down from the atrium skylight and the glazing. */
export function VolumetricSunbeams() {
  const { sunbeams } = LIGHTING_CONFIG;
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uColor: { value: new THREE.Color(sunbeams.color) },
          uOpacity: { value: sunbeams.opacity },
          uFresnelPower: { value: sunbeams.fresnelPower },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    [sunbeams]
  );
  const beams = useMemo(
    () => sunbeams.beams.map((b) => ({ ...b, ...beamTransform(b, sunbeams.direction) })),
    [sunbeams]
  );
  useEffect(() => () => material.dispose(), [material]);

  return (
    <group>
      {beams.map((b) => (
        <mesh key={b.top.join()} position={b.position} quaternion={b.quaternion} material={material} raycast={() => null}>
          {/* cylinder +Y is the top (radiusTop); rotated so +Y points back toward the sun */}
          <cylinderGeometry args={[b.radiusTop, b.radiusBottom, b.length, 18, 1, true]} />
        </mesh>
      ))}
    </group>
  );
}
