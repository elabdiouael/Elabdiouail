/**
 * Full-screen background: a slow domain-warped "plaster light" field in the
 * mood colors, a sebka (8-fold star lattice) that the cursor reveals like a
 * torch, a scroll-driven accent drift, vignette and film grain.
 */
export const backgroundVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.9999, 1.0);
}`;

export const backgroundFragment = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform vec2 uRes;
uniform vec2 uPointer;
uniform float uPointerOn;
uniform vec3 uBg;
uniform vec3 uDeep;
uniform vec3 uBlue;
uniform vec3 uEmerald;
uniform vec3 uBrass;
uniform float uLatticeScale;
uniform float uReveal;
uniform float uBase;
uniform float uGrain;
uniform float uWash;
uniform float uWarp;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
  return v;
}
float grid(vec2 p, float w) {
  vec2 g = abs(fract(p) - 0.5);
  return 1.0 - smoothstep(0.0, w, min(g.x, g.y));
}
// Two square grids, one turned 45°: their overlap draws 8-point khatam stars.
float sebka(vec2 p) {
  float w = 0.035;
  float a = grid(p, w);
  vec2 r = mat2(0.7071, -0.7071, 0.7071, 0.7071) * p * 1.0;
  float b = grid(r + 0.5, w);
  return max(a, b);
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  float t = uTime * 0.035;

  vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 + vec2(5.2, 1.3) - t));
  float r = fbm(p * 1.2 + uWarp * q + vec2(1.7, 9.2) + t * 0.6);

  vec3 col = mix(uBg, uDeep, smoothstep(0.25, 0.95, r));
  float drift = uScroll * 6.2831;
  float wb = smoothstep(0.52, 0.98, q.x) * (0.5 + 0.5 * cos(drift));
  float we = smoothstep(0.55, 0.98, q.y) * (0.5 + 0.5 * sin(drift + 1.3));
  col = mix(col, uBlue, wb * uWash);
  col = mix(col, uEmerald, we * uWash * 0.75);
  col = mix(col, uBrass, smoothstep(0.6, 0.95, r) * 0.1);

  vec2 m = (uPointer - 0.5) * vec2(aspect, 1.0);
  float torch = exp(-dot(p - m, p - m) / (uReveal * uReveal)) * uPointerOn;
  float lattice = sebka(p * uLatticeScale + vec2(0.0, uScroll * 4.0));
  col = mix(col, uBrass, lattice * (uBase + torch * 0.55));
  col += uBrass * torch * 0.06;

  float vig = smoothstep(1.25, 0.35, length(p * vec2(0.9, 1.1)));
  col *= mix(0.86, 1.0, vig);
  col += (hash(vUv * uRes + fract(uTime) * 91.0) - 0.5) * uGrain;

  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;
