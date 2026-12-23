'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { useReducedMotionRef } from '@/hooks/useReducedMotion';
import { LIGHT_LAYERS } from '@/scene/materials/bakedLightChunk';
import { beamGeometry, BEAM } from './geometry/buildBeam';

const VERTEX = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

/** Marches the camera ray through the light pyramid; every step is tinted by the picture it carries. */
const FRAGMENT = /* glsl */ `
uniform sampler2D uPicture;
uniform vec3 uApex;
uniform vec3 uAxis;     // throw distance (z), half width, half height of the picture
uniform float uDrop;    // picture center relative to the lens
uniform float uTime;
uniform float uOpacity;
uniform float uDust;
uniform vec3 uTint;
varying vec3 vWorld;

float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
/* Position inside the pyramid: xy = -1..1 across the picture, z = 0 lens .. 1 screen. */
vec3 beamSpace(vec3 p) {
  vec3 q = p - uApex;
  float t = max(-q.z / uAxis.x, 1e-3);
  return vec3(q.x / (uAxis.y * t), (q.y - uDrop * t) / (uAxis.z * t), t);
}
void main() {
  vec3 ray = vWorld - cameraPosition;
  float len = length(ray);
  ray /= len;
  const int STEPS = 10;
  float reach = min(len, 11.0);
  float jitter = hash(vec3(gl_FragCoord.xy, 1.0));
  vec3 sum = vec3(0.0);
  for (int i = 0; i < STEPS; i++) {
    vec3 p = cameraPosition + ray * (len - reach * (float(i) + jitter) / float(STEPS));
    vec3 b = beamSpace(p);
    float inside = step(max(abs(b.x), abs(b.y)), 1.0) * step(b.z, 1.0) * step(0.02, b.z) * step(p.z, uApex.z);
    if (inside < 0.5) continue;
    float edge = smoothstep(1.0, 0.86, max(abs(b.x), abs(b.y)));
    vec3 picture = textureLod(uPicture, b.xy * 0.5 + 0.5, 5.0).rgb;
    float dust = 0.55 + 0.9 * noise(p * uDust + vec3(uTime, -uTime * 0.6, uTime * 0.4));
    sum += (picture + uTint * 0.25) * edge * dust / (0.12 + b.z * b.z * 1.6);
  }
  gl_FragColor = vec4(sum * uOpacity * reach / float(STEPS), 1.0);
  #include <colorspace_fragment>
}`;

/** The projector's beam: dusty shafts coloured by the film, from the booth window to the screen. */
export function ProjectorBeam({ texture }) {
  const { beam } = CINEMA.booth;
  const reduced = useReducedMotionRef();
  const mesh = useRef(null);
  const geometry = useMemo(() => beamGeometry(), []);
  const material = useMemo(
    () => new THREE.ShaderMaterial({
      vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
      uniforms: {
        uPicture: { value: null }, uTime: { value: 0 }, uTint: LIGHT_LAYERS.film,
        uApex: { value: new THREE.Vector3(...BEAM.apex) }, uAxis: { value: new THREE.Vector3(BEAM.throw, BEAM.halfW, BEAM.halfH) }, uDrop: { value: BEAM.drop },
        uOpacity: { value: beam.opacity }, uDust: { value: beam.dustScale },
      },
    }),
    [beam],
  );
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  useEffect(() => { mesh.current.material.uniforms.uPicture.value = texture; }, [material, texture]);
  useFrame((_, delta) => {
    if (!reduced.current) mesh.current.material.uniforms.uTime.value += delta * beam.dustSpeed * 4;
  });
  return <mesh ref={mesh} geometry={geometry} material={material} renderOrder={5} raycast={() => null} />;
}
