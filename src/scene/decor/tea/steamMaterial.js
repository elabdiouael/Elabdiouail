import * as THREE from 'three';

const VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  // Upright card that always faces the visitor.
  vec3 center = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - center));
  vec3 world = center + side * position.x + vec3(0.0, position.y, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`;

const FRAGMENT = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  float h = vUv.y;
  float sway = (noise(vec2(h * 2.2 - uTime * 2.0, 3.0)) - 0.5) * 0.55 * h;
  float x = vUv.x - 0.5 + sway;
  float width = 0.07 + 0.3 * h;
  float body = exp(-x * x / (width * width));
  float wisps = 0.0;
  wisps += noise(vec2(x * 7.0, h * 4.0 - uTime * 5.0)) * 0.65;
  wisps += noise(vec2(x * 15.0 + 4.0, h * 8.0 - uTime * 8.0)) * 0.35;
  float edges = smoothstep(0.0, 0.12, h) * (1.0 - smoothstep(0.35, 1.0, h)) * (1.0 - smoothstep(0.36, 0.5, abs(vUv.x - 0.5)));
  gl_FragColor = vec4(vec3(1.0), body * smoothstep(0.32, 0.85, wisps) * edges * uOpacity);
  #include <colorspace_fragment>
}`;

/** Wisps of steam on one card. */
export const createSteamMaterial = (opacity) => new THREE.ShaderMaterial({
  vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false,
  uniforms: { uTime: { value: 0 }, uOpacity: { value: opacity } },
});
