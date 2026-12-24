/** Dunes at dusk: long ridges, sharp on the lee side, rippled by the wind. */
export const dunes = /* glsl */ `
float ridge(vec3 q, float f, float w) {
  float x = q.x * f + q.z * f * 0.35 + fbm(q * 5.0) * w;
  float s = fract(x);
  return s < 0.72 ? s / 0.72 : (1.0 - s) / 0.28;
}
void surface(vec3 q, float px, inout Look l) {
  float e = 0.004;
  vec3 t = normalize(cross(q, vec3(0, 0, 1))); vec3 b = cross(q, t);
  float h = ridge(q, 16.0, 4.0);
  float hx = ridge(normalize(q + t * e), 16.0, 4.0); float hy = ridge(normalize(q + b * e), 16.0, 4.0);
  float ripple = sin((q.x * 240.0 + fbm(q * 18.0) * 30.0)) * 0.5 + 0.5;
  float fine = 1.0 - smoothstep(0.004, 0.012, px);
  l.normal = normalize(q - (t * (hx - h) + b * (hy - h)) * 2.6);
  l.color = mix(uColors[2], uColors[0], smoothstep(0.0, 0.6, h) * 0.75 + 0.25);
  l.color = mix(l.color, uColors[1], smoothstep(0.5, 1.0, h) * 0.7);
  l.color *= 0.92 + 0.12 * ripple * fine;
  l.glow = uColors[3] * smoothstep(0.96, 1.0, h) * 0.05 + uColors[1] * near(q) * 0.25;
}`;
