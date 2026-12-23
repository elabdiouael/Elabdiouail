import * as THREE from 'three';

const VERTEX = /* glsl */ `
varying vec3 vWorld;
varying vec3 vFacing;
void main() {
  vWorld = position; // built in world space
  vFacing = normal;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}`;

/** Every point of the wall looks back at the lantern: is there a hole on the way? */
const FRAGMENT = /* glsl */ `
uniform vec3 uLamp;
uniform vec3 uColor;
uniform float uTurn;
uniform float uCount;
uniform float uSize;
uniform float uSoftness;
uniform vec2 uFade;
varying vec3 vWorld;
varying vec3 vFacing;
void main() {
  vec3 ray = vWorld - uLamp;
  float far = length(ray);
  ray /= far;
  float up = asin(clamp(ray.y, -1.0, 1.0));
  float around = atan(ray.z, ray.x) + uTurn;
  vec2 cell = vec2(around, up) * uCount / 6.2831853;
  cell.x += 0.5 * mod(floor(cell.y), 2.0);
  vec2 narrow = vec2(cos(up), 1.0);
  vec2 p = (fract(cell) - 0.5) * narrow;
  vec2 q = vec2(p.x + p.y, p.x - p.y) * 0.70711;
  float star = min(max(abs(p.x), abs(p.y)), max(abs(q.x), abs(q.y))) - uSize; // two squares, one turned
  float blur = uSoftness * (0.6 + far);
  float light = 1.0 - smoothstep(-blur, blur, star);
  light *= 1.0 - smoothstep(0.95, 1.25, abs(up)); // the solid mounts, above and below
  float falloff = max(dot(-ray, vFacing), 0.0) / (0.35 + far * far) * (1.0 - smoothstep(uFade.x, uFade.y, far));
  gl_FragColor = vec4(uColor * (light + 0.05) * falloff, 1.0);
  #include <colorspace_fragment>
}`;

/** Light of a pierced lantern, added onto the walls around it. */
export const createStarLightMaterial = ({ count, size, softness, fade }, lamp) => new THREE.ShaderMaterial({
  vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  polygonOffset: true, polygonOffsetFactor: -2,
  uniforms: {
    uLamp: { value: new THREE.Vector3(...lamp) }, uColor: { value: new THREE.Color() }, uTurn: { value: 0 },
    uCount: { value: count }, uSize: { value: size }, uSoftness: { value: softness }, uFade: { value: new THREE.Vector2(...fade) },
  },
});
