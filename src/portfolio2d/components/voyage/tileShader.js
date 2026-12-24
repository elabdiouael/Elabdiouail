/** Little stars of glazed clay in orbit. Broken loose (uChaos), they fly out in every direction. */
export const tileVertex = /* glsl */ `
attribute vec4 aSeed;
uniform vec3 uCenter;
uniform float uRadius;
uniform vec2 uRing;
uniform mat3 uTilt;
uniform float uSize;
uniform float uTime;
uniform float uChaos;
uniform float uBurst;
uniform float uDial;
uniform vec3 uColors[4];
uniform vec3 uTint;
uniform float uTintAmount;
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vToEye;
varying float vClear;
uniform vec2 uClear;

vec3 turn(vec3 v, vec3 k, float a) { return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - cos(a)); }

void main() {
  float r = mix(uRing.x, uRing.y, sqrt(aSeed.x));
  float drift = uDial > 0.5 ? 0.0 : uTime * 0.09 / pow(r, 1.5);
  float a = aSeed.y * 6.2831853 + drift;
  vec3 p = uTilt * vec3(cos(a) * r, (aSeed.z - 0.5) * 0.05, sin(a) * r);
  vec3 out_ = normalize(vec3(aSeed.y, aSeed.z, aSeed.w) * 2.0 - 1.0 + 1e-3);
  p = mix(p, out_ * (0.7 + uBurst * aSeed.x), uChaos) * uRadius;

  vec3 k = normalize(vec3(aSeed.w, aSeed.x, aSeed.y) - 0.5 + 1e-3);
  float spin = uTime * (0.3 + aSeed.z) + aSeed.w * 20.0 + uChaos * 9.0;
  float size = uSize * (0.45 + aSeed.w) * (1.0 + uChaos * 0.9);

  // Behind the planet it cannot be seen: the planet has no depth of its own to hide it.
  vec3 eye = cameraPosition - uCenter;
  vec3 ray = normalize(p - eye);
  float b = -dot(eye, ray);
  float miss = length(eye + ray * b);
  float hidden = miss < uRadius && length(p - eye) > b ? 0.0 : 1.0;
  vec3 world = uCenter + p + turn(position, k, spin) * size * hidden;

  vNormal = turn(normal, k, spin);
  vToEye = cameraPosition - world;
  // On the dial the colour tells the score: from bad to good around the ring.
  float at = fract(aSeed.y + 0.25);
  vec3 dial = at < 0.36 ? vec3(0.8, 0.12, 0.14) : at < 0.68 ? vec3(0.95, 0.55, 0.16) : vec3(0.1, 0.62, 0.36);
  vec3 c = uColors[int(aSeed.z * 3.99)];
  vColor = mix(mix(c, dial, uDial), uTint, uTintAmount * 0.65);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
  vClear = mix(smoothstep(uClear.x, uClear.y, gl_Position.x / gl_Position.w), 1.0, uChaos);
}`;

export const tileFragment = /* glsl */ `
uniform vec3 uSun;
uniform float uFade;
varying vec3 vColor;
varying vec3 vNormal;
varying vec3 vToEye;
varying float vClear;
void main() {
  vec3 v = normalize(vToEye);
  vec3 n = normalize(vNormal);
  n *= sign(dot(n, v) + 1e-4);
  float light = max(0.0, dot(n, uSun)) * 1.1 + 0.28;
  float shine = pow(max(0.0, dot(reflect(-uSun, n), v)), 24.0);
  gl_FragColor = vec4(vColor * light + shine * 0.9, uFade * vClear);
  #include <colorspace_fragment>
}`;
