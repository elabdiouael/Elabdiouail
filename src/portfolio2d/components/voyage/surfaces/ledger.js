/** Rows of data running around the planet: most pass, a few are rejected. */
export const ledger = /* glsl */ `
void surface(vec3 q, float px, inout Look l) {
  float lat = asin(clamp(q.y, -1.0, 1.0));
  float rows = 46.0;
  float r = floor(lat / PI * rows);
  float mid = (r + 0.5) / rows * PI;
  float n = max(6.0, floor(110.0 * cos(mid)));
  float speed = (hash1(r + 40.0) - 0.35) * 0.07;
  float x = (atan(q.z, q.x) / (2.0 * PI) + 0.5 + uTime * speed) * n;
  float cell = mod(floor(x), n);
  vec2 f = vec2(fract(x), fract(lat / PI * rows));
  float aa = px * rows * 0.4 + 0.02;
  float h = hash1(cell * 1.31 + r * 17.7); float g = hash1(cell * 2.7 + r * 5.1);
  float w = 0.35 + 0.6 * g;
  float bar = smoothstep(0.0, aa, f.x - 0.06) * smoothstep(0.0, aa, w - f.x) * smoothstep(0.0, aa, f.y - 0.24) * smoothstep(0.0, aa, 0.76 - f.y);
  vec3 ink = h < 0.62 ? uColors[1] : h < 0.955 ? uColors[2] : uColors[3];
  float on = step(0.36, g) * (0.45 + 0.55 * step(0.5, fract(h * 7.0 + uTime * 0.12)));
  float lit = near(q);
  l.color = uColors[0] * (0.8 + 0.5 * hash1(r));
  l.glow = ink * bar * on * (0.55 + lit * 1.6) + uColors[2] * lit * 0.12;
  l.night = ink * bar * on * 0.4;
  l.gloss = 0.3;
}`;
