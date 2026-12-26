import { CROSSING } from '@/config/crossing.config';

const { bars, frames, stones } = CROSSING;
const f1 = (n) => Number(n).toFixed(3);

/**
 * Frames: steel bars that fly in from all around, settle along the outline, and give way as you walk
 * through. Stones: slabs that rise from below, a few steps ahead of you, and light up under your feet.
 */
export const gateVertex = /* glsl */ `
attribute vec4 aAt;
attribute float aRow;
attribute vec4 aSeed;
uniform vec3 uCenters[${frames}];
uniform vec2 uSize;
uniform float uTwist;
uniform float uOpen;
uniform float uYield;
uniform float uBar;
uniform float uTime;
uniform vec3 uColors[4];
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vToEye;
varying vec2 vAt;
varying float vGlow;
varying float vFade;

vec3 turn(vec3 v, vec3 k, float a) { return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - cos(a)); }
vec2 spin(vec2 v, float a) { float c = cos(a); float s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }

void main() {
  vec3 axis = normalize(aSeed.wxy - 0.5 + 1e-3);
  vec3 bar = position;
  vec3 n = vec3(0.0, 0.0, 1.0);
  vec3 world;
  float ahead;

  if (aAt.w < -0.5) {
    float along = clamp(aAt.y, 0.0, 0.9999) * ${f1(frames - 1)};
    int i = int(along);
    vec3 c = mix(uCenters[i], uCenters[i + 1], fract(along));
    ahead = cameraPosition.z - c.z;
    float up = smoothstep(${f1(stones.ahead[0])}, ${f1(stones.ahead[1])}, ahead + aSeed.x * 5.0) * smoothstep(0.35, 0.9, uOpen);
    float away = 1.0 - up;
    bar = turn(vec3(bar.x, 0.0, -bar.y) * ${f1(stones.size)}, axis, away * 5.0);
    n = turn(vec3(0.0, 1.0, 0.0), axis, away * 5.0);
    float here = exp(-pow((ahead - 5.0) * 0.38, 2.0));
    vec2 p = vec2(aAt.x * ${f1(stones.width / 2 + 0.45)}, -uSize.y * 0.86 - away * away * ${f1(stones.depth)} * (0.5 + aSeed.y) - here * 0.08);
    world = c + vec3(spin(p, uTwist * aAt.y), 0.0) + bar;
    vGlow = here * 0.75;
    vFade = smoothstep(0.0, 0.25, up) * smoothstep(0.6, 2.4, ahead);
  } else {
    int i = int(aAt.w + 0.5);
    float place = aAt.w / ${f1(frames - 1)};
    vec3 c = uCenters[i];
    ahead = cameraPosition.z - c.z;
    float start = place * 0.4 + aSeed.x * 0.25;
    float k = smoothstep(start, start + 0.35, uOpen);
    float way = smoothstep(uYield, 0.0, ahead);
    float loose = 1.0 - k;
    float angle = loose * (4.0 + aSeed.y * 6.0) + way * way * 2.6 * (aSeed.z - 0.3);
    float size = uBar * mix(1.0, ${f1(bars.outerSize)}, aRow) * (0.35 + 0.65 * k);
    bar = vec3(spin(bar.xy, aAt.z), 0.0) * size;
    bar = turn(bar, axis, angle);
    n = turn(n, axis, angle);
    vec2 edge = aAt.xy * uSize * (1.0 + aRow * ${f1(bars.outer - 1)}) * (1.0 + way * way * (0.12 + aSeed.y * 0.3));
    vec3 p = vec3(spin(edge, uTwist * place), 0.0);
    vec3 from = (aSeed.xyz * 2.0 - 1.0) * vec3(17.0, 12.0, 14.0);
    world = c + mix(from + p * 0.6, p, k) + bar;
    // A light runs through the row, toward the next world.
    vGlow = (0.22 + 0.5 * step(0.9, place)) * k + pow(max(0.0, sin(uTime * 2.2 - aAt.w * 0.9)), 12.0) * 0.55 * k;
    vFade = smoothstep(0.02, 0.2, uOpen) * (0.55 + 0.45 * k) * smoothstep(0.3, 1.6, ahead);
  }

  vAt = position.xy;
  float pick = aAt.w < -0.5 ? aSeed.z : fract(aAt.w * 0.5) * 0.5 + aRow * 0.3 + step(0.86, aSeed.z) * 0.24;
  // No two bars have quite the same shade, and the far ones sink into the dark.
  vColor = uColors[int(min(pick, 0.99) * 4.0)] * (0.72 + 0.42 * aSeed.y) * mix(1.0, 0.45, smoothstep(12.0, 46.0, ahead));
  vNormal = n;
  vToEye = cameraPosition - world;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}`;

export const gateFragment = /* glsl */ `
uniform float uFade;
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vToEye;
varying vec2 vAt;
varying float vGlow;
varying float vFade;
void main() {
  vec3 v = normalize(vToEye);
  vec3 n = normalize(vNormal);
  n *= sign(dot(n, v) + 1e-4);
  // Across the bar, from its middle (0) to its edge (1): a line of light, a groove, a rounded rim.
  vec2 a = abs(vAt) / vec2(${f1(bars.length / 2)}, ${f1(bars.depth / 2)});
  float w = fwidth(a.y) + 1e-4;
  float ends = 1.0 - smoothstep(0.9, 0.94, a.x);
  float heart = (1.0 - smoothstep(0.2 - w, 0.2 + w, a.y)) * ends;
  float groove = smoothstep(0.2 - w, 0.2 + w, a.y) * (1.0 - smoothstep(0.36 - w, 0.36 + w, a.y)) * ends;
  float rim = max(smoothstep(0.76, 1.0, a.y), smoothstep(0.96, 1.0, a.x));
  vec3 metal = mix(vColor, vec3(1.0, 0.95, 0.86) * dot(vColor, vec3(0.5)) + 0.1, heart * 0.75) * (1.0 - groove * 0.5);
  vec3 lamp = normalize(vec3(-0.35, 0.75, 0.55));
  float light = max(0.0, dot(n, lamp)) * 0.8 + 0.34 - rim * 0.2;
  float shine = pow(max(0.0, dot(reflect(-lamp, n), v)), 20.0);
  gl_FragColor = vec4(metal * (light + vGlow * (1.1 + heart * 1.4)) + shine * (0.55 + heart * 0.3), vFade * uFade);
  #include <colorspace_fragment>
}`;
