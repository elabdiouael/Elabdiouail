/** A planet cut open like an agate: layer upon layer, with seams of gold. The layers under the pointer light up, and some glow at night. */
export const strata = /* glsl */ `
vec3 layerColor(float id) {
  float g = hash1(id * 1.7 + 9.0);
  vec3 c = g < 0.4 ? uColors[0] : g < 0.68 ? mix(uColors[0], uColors[1], 0.55) : g < 0.86 ? uColors[1] : g < 0.94 ? mix(uColors[3], uColors[0], 0.25) : uColors[2];
  return c * (0.62 + 0.62 * hash1(id + 2.0));
}
void surface(vec3 q, float px, inout Look l) {
  float bend = (fbm(q * 1.3 + 3.0) - 0.5) * 0.85 + (noise(q * 5.0) - 0.5) * 0.05;
  float h = (dot(q, vec3(0.31, 0.88, 0.36)) + bend) * uCells;
  float id = floor(h);
  float u = h - id;
  float aa = min(0.45, px * uCells * 1.7 + 0.012);
  l.color = mix(layerColor(id), layerColor(id + 1.0), smoothstep(1.0 - aa, 1.0, u));
  // Fine lines inside a layer, as they were laid down.
  float grain = noise(vec3(h * 9.0, q.x * 2.0, q.z * 2.0));
  l.color *= 0.8 + 0.36 * grain;
  float seam = 1.0 - smoothstep(0.045, 0.045 + aa, min(u, 1.0 - u));
  float gold = seam * step(0.6, hash1(floor(h + 0.5) * 3.1 + 4.0));
  l.color = mix(l.color, uColors[2] * 1.15, gold);
  l.gloss = 0.75 + 0.25 * gold;
  float dip = (u - 0.5) * 0.16;
  l.normal = normalize(q + vec3(0.31, 0.88, 0.36) * dip);
  float lit = near(q);
  l.glow = layerColor(id) * lit * 1.1 + uColors[2] * gold * (lit * 1.6 + 0.1);
  l.night = (uColors[2] * gold * 0.9 + layerColor(id) * step(0.7, hash1(id + 5.0)) * 0.5) * (0.6 + 0.4 * sin(uTime * 0.5 + id));
}`;
