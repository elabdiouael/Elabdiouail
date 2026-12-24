/** Bare moon: craters of two sizes over soft plains. */
export const moon = /* glsl */ `
float crater(vec3 q, float n, float seed, inout vec3 bend) {
  float id; float gap;
  vec3 c = cellOf(q, n, id, gap);
  float r = 0.25 + 0.6 * hash1(id + seed);
  float d = length(inCell(q, c, n)) / r;
  float rim = smoothstep(0.55, 0.95, d) * smoothstep(1.25, 0.95, d);
  bend += normalize(q - c + 1e-4) * (rim - smoothstep(1.0, 0.4, d) * smoothstep(0.1, 0.6, d)) * 0.6;
  return rim * 0.6 - smoothstep(0.95, 0.6, d) * 0.45;
}
void surface(vec3 q, float px, inout Look l) {
  vec3 bend = vec3(0.0);
  float plain = fbm(q * 2.4);
  float h = crater(q, 90.0, 1.0, bend) + crater(q, 700.0, 8.0, bend) * 0.5;
  l.color = mix(uColors[2], uColors[1], smoothstep(0.3, 0.7, plain));
  l.color = mix(l.color, uColors[3], clamp(h, 0.0, 1.0) * 0.6) * (1.0 + min(h, 0.0) * 0.5);
  l.color *= 0.85 + 0.3 * noise(q * 60.0);
  l.normal = normalize(q + bend * 0.32);
  l.glow = uColors[1] * near(q) * 0.25;
}`;
