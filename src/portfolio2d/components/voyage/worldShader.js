import { COMMON } from './surfaces/common';
import { SURFACES } from './surfaces';

/** A square facing the camera, just large enough for the planet and its air. */
export const worldVertex = /* glsl */ `
uniform vec3 uCenter;
uniform float uRadius;
uniform float uReach;
varying vec3 vRay;
void main() {
  vec3 to = uCenter - cameraPosition;
  float d = length(to);
  vec3 f = to / d;
  vec3 r = normalize(cross(f, vec3(0.0, 1.0, 0.0)));
  float R = uRadius * uReach;
  float half_ = d > R * 1.05 ? R * d / sqrt(d * d - R * R) : R * 4.0;
  vec3 p = uCenter + (r * position.x + cross(r, f) * position.y) * half_;
  vRay = p - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;

/**
 * The planet is drawn by calculation, not from triangles: its edge stays round and sharp at any
 * size, for the price of one square. The surface file only says what each place looks like.
 */
export const worldFragment = (surface) => /* glsl */ `
uniform vec3 uCenter;
uniform float uRadius;
uniform mat3 uTurn;
uniform vec3 uSun;
uniform vec3 uColors[4];
uniform float uCells;
uniform vec3 uAir;
uniform float uAirAmount;
uniform float uTime;
uniform float uFade;
uniform float uChaos;
uniform vec4 uTouch;
uniform float uTouchRadius;
uniform vec4 uWave;
uniform vec3 uGaze;
uniform vec3 uTint;
uniform float uTintAmount;
varying vec3 vRay;

struct Look { vec3 color; vec3 glow; vec3 night; vec3 normal; float gloss; };
${COMMON}
/** 0..1: how close a place is to the pointer, or to the ring of a click. */
float near(vec3 q) {
  float d = length(q - uTouch.xyz);
  float w = length(q - uWave.xyz) - uWave.w;
  float ring = uWave.w > 0.0 ? exp(-w * w * 70.0) * max(0.0, 1.0 - uWave.w * 0.5) : 0.0;
  return min(1.0, exp(-d * d / (uTouchRadius * uTouchRadius)) * uTouch.w + ring);
}
${SURFACES[surface]}

void main() {
  vec3 rd = normalize(vRay);
  vec3 oc = cameraPosition - uCenter;
  float b = dot(oc, rd);
  vec3 closest = oc - rd * b;
  float miss = length(closest) / uRadius;
  float edge = fwidth(miss) * 1.2 + 1e-5;
  float solid = 1.0 - smoothstep(1.0 - edge, 1.0 + edge * 0.2, miss);
  vec3 air = mix(uAir, uTint, uTintAmount);

  // The air around it, brighter toward the sun.
  vec3 side = closest / max(length(closest), 1e-4);
  float toSun = clamp(dot(side, uSun) * 0.6 + 0.5, 0.0, 1.0);
  float h = max(0.0, miss - 1.0);
  float reach = clamp((1.0 - h / 0.34), 0.0, 1.0);
  float halo = (exp(-h * 26.0) * 0.75 + exp(-h * 9.0) * 0.28) * reach * reach * uAirAmount * (0.12 + toSun);
  vec3 col = air * halo * (1.0 - solid);
  float alpha = clamp(halo * 0.45, 0.0, 0.8) * (1.0 - solid);

  if (solid > 0.0) {
    float inside = max(0.0, uRadius * uRadius - dot(closest, closest));
    vec3 n = normalize(oc + rd * (-b - sqrt(inside)));
    vec3 q = uTurn * n;
    float px = clamp(fwidth(miss), 0.0002, 0.05) / max(0.18, abs(dot(n, rd)));
    Look l = Look(vec3(0.5), vec3(0.0), vec3(0.0), q, 0.0);
    surface(q, px, l);
    vec3 nn = normalize(l.normal * uTurn); // back to the room: the inverse of a turn is its transpose
    float day = dot(n, uSun);
    float light = smoothstep(-0.12, 0.9, dot(nn, uSun)) * smoothstep(-0.22, 0.12, day);
    float shine = pow(max(0.0, dot(reflect(rd, nn), uSun)), 48.0) * l.gloss * step(0.0, day);
    float rim = pow(1.0 - max(0.0, -dot(n, rd)), 3.0);
    vec3 s = l.color * (light * 1.35 + 0.045) + l.glow + l.night * smoothstep(0.12, -0.2, day);
    s += vec3(1.0, 0.94, 0.84) * shine * 0.9;
    s = mix(s, uTint * (0.3 + light), uTintAmount * 0.22);
    s += air * rim * uAirAmount * (0.1 + 0.9 * smoothstep(-0.35, 0.6, day));
    s += mix(air, vec3(1.0, 0.8, 0.5), 0.5) * uChaos * (0.1 + noise(q * 9.0 + uTime * 6.0) * 0.9);
    col = mix(col, s, solid);
    alpha = mix(alpha, 1.0, solid);
  }
  col = col / (1.0 + col * 0.22);
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
  gl_FragColor *= uFade;
}`;
