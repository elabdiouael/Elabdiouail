import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DETAILS } from '@/config/details.config';

const { basin, bowl, streams, crown } = DETAILS.fountain;
const STEPS = 9;
const RING = 0.1;

/** A ribbon of water along `path(t)` → [distance from the axis, height], seen from every side (two crossed strips). */
function ribbon(path, width, angle) {
  const strips = [0, 1].map((crossed) => {
    const strip = new THREE.PlaneGeometry(1, 1, 1, STEPS);
    const p = strip.attributes.position;
    for (let i = 0; i < p.count; i += 1) {
      const t = 0.5 - p.getY(i);
      const side = p.getX(i) * width * (1 - 0.45 * t);
      const [r, y] = path(t);
      p.setXYZ(i, crossed ? 0 : side, y, r + (crossed ? side : 0));
    }
    return strip;
  });
  return mergeGeometries(strips).rotateY(angle);
}

const around = (count, make) => Array.from({ length: count }, (_, i) => make(((i + 0.5) * 2 * Math.PI) / count));
/** 0 = falling ribbon, 1 = ring where it lands. */
const kind = (geometry, value) => geometry.setAttribute('aRing', new THREE.BufferAttribute(new Float32Array(geometry.attributes.position.count).fill(value), 1));

export function buildFallingWater() {
  const from = bowl.radius * 0.99;
  const drop = bowl.lip - basin.water;
  const peak = bowl.lip + 0.08;
  const falls = around(streams.count, (a) => ribbon((t) => [from + streams.reach * Math.sqrt(t), bowl.lip + 0.004 - drop * t * t], streams.width, a));
  const jets = around(crown.count, (a) => ribbon((t) => [crown.reach * t, peak + 4 * crown.height * t * (1 - t) - (peak - bowl.water) * t * t], crown.width, a));
  const rings = around(streams.count, (a) => new THREE.PlaneGeometry(RING * 2, RING * 2).rotateX(-Math.PI / 2).translate(0, basin.water + 0.003, from + streams.reach - 0.02).rotateY(a));
  return mergeGeometries([...falls.map((g) => kind(g, 0)), ...jets.map((g) => kind(g, 0)), ...rings.map((g) => kind(g, 1))]);
}

const VERTEX = /* glsl */ `
attribute float aRing;
varying float vRing;
varying vec2 vUv;
void main() {
  vUv = uv;
  vRing = aRing;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAGMENT = /* glsl */ `
uniform float uTime;
uniform vec3 uLight;
varying float vRing;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  // Threads of water that break up on the way down.
  // Along an edge the graphics card reads a hair past the ribbon: below 0, sqrt has no answer.
  float fallen = clamp(1.0 - vUv.y, 0.0, 1.0);
  float thread = noise(vec2(vUv.x * 5.0, sqrt(fallen) * 9.0 - uTime * 4.0));
  float edge = 1.0 - smoothstep(0.25, 0.5, abs(vUv.x - 0.5));
  float fall = edge * mix(0.55, smoothstep(0.3, 0.75, thread), 0.35 + 0.6 * fallen);
  // Rings spreading where they land.
  float d = length(vUv - 0.5) * 2.0;
  float ring = (0.5 + 0.5 * sin(d * 19.0 - uTime * 8.0)) * (1.0 - smoothstep(0.25, 1.0, d)) * 0.5;
  float alpha = mix(fall * 0.72, ring, vRing);
  gl_FragColor = vec4(uLight * mix(0.8, 1.15, thread), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export const createFallingWaterMaterial = () => new THREE.ShaderMaterial({
  vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { uTime: { value: 0 }, uLight: { value: new THREE.Color() } },
});
