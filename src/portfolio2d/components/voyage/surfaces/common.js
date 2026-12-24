/** Shared by every surface: noise, and an even mosaic of a sphere (spherical Fibonacci, after Keinert et al. 2015). */
export const COMMON = /* glsl */ `
#define PI 3.14159265
#define PHI 1.61803399

float hash1(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; }
  return v;
}

/** Nearest of n evenly spread cells: xyz = its middle, id = its number, gap = how far the next cell is (0 on a joint). */
vec3 cellOf(vec3 p, float n, out float id, out float gap) {
  float phi = atan(p.y, p.x);
  float k = max(2.0, floor(log(n * PI * 2.2360680 * max(1e-5, 1.0 - p.z * p.z)) / log(PHI + 1.0)));
  float fk = pow(PHI, k) / 2.2360680;
  vec2 F = vec2(round(fk), round(fk * PHI));
  vec2 ka = -2.0 * F / n;
  vec2 kb = 2.0 * PI * (fract((F + 1.0) * PHI) - (PHI - 1.0));
  mat2 inv = mat2(ka.y, -ka.x, -kb.y, kb.x) / (ka.y * kb.x - ka.x * kb.y);
  vec2 c = floor(inv * vec2(phi, p.z - 1.0 + 1.0 / n));
  float d1 = 8.0; float d2 = 8.0; vec3 best = p; id = 0.0;
  for (int s = 0; s < 4; s++) {
    vec2 uv = vec2(float(s % 2), float(s / 2));
    float z = dot(ka, uv + c) + 1.0 - 1.0 / n;
    z = clamp(z, -1.0, 1.0) * 2.0 - z;
    float i = floor(n * 0.5 - z * n * 0.5);
    float a = 2.0 * PI * fract(i * PHI);
    float cz = 1.0 - (2.0 * i + 1.0) / n;
    float sz = sqrt(max(0.0, 1.0 - cz * cz));
    vec3 q = vec3(cos(a) * sz, sin(a) * sz, cz);
    float d = dot(q - p, q - p);
    if (d < d1) { d2 = d1; d1 = d; id = i; best = q; } else if (d < d2) d2 = d;
  }
  gap = (sqrt(d2) - sqrt(d1)) * sqrt(n) * 0.5;
  return best;
}
/** Place inside a cell, about -1..1. */
vec2 inCell(vec3 q, vec3 c, float n) {
  vec3 t = normalize(cross(c, abs(c.y) > 0.9 ? vec3(1, 0, 0) : vec3(0, 1, 0)));
  return vec2(dot(q - c, t), dot(q - c, cross(c, t))) * sqrt(n) * 0.5;
}
/** Eight-pointed star of zellige (two squares): distance from its middle, 1 on a unit star. */
float khatam(vec2 u) { u = abs(u); return min(max(u.x, u.y), (u.x + u.y) * 0.70710678); }
`;
