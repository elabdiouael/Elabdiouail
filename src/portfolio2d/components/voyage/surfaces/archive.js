/** The library planet: shelf over shelf of spines; the ones near the pointer slide out. */
export const archive = /* glsl */ `
void surface(vec3 q, float px, inout Look l) {
  float lat = asin(clamp(q.y, -1.0, 1.0));
  float rows = 22.0;
  float r = floor(lat / PI * rows);
  float n = max(8.0, floor(150.0 * cos((r + 0.5) / rows * PI)));
  float x = (atan(q.z, q.x) / (2.0 * PI) + 0.5) * n;
  float book = mod(floor(x), n);
  vec2 f = vec2(fract(x), fract(lat / PI * rows));
  float h = hash1(book * 1.7 + r * 23.0); float g = hash1(book * 3.1 + r * 7.0);
  float aa = px * rows * 0.4 + 0.02;
  float tall = 0.62 + 0.28 * g;
  float spine = smoothstep(0.0, aa * 3.0, f.x - 0.05) * smoothstep(0.0, aa * 3.0, 0.95 - f.x) * smoothstep(0.0, aa, f.y - 0.08) * smoothstep(0.0, aa, tall - f.y);
  float label = step(abs(f.y - tall * 0.66), 0.045);
  vec3 cover = h < 0.55 ? mix(uColors[0], uColors[1], g) : h < 0.8 ? uColors[1] : h < 0.93 ? uColors[2] : uColors[3];
  float lit = near(q);
  l.color = mix(uColors[0] * 0.25, cover, spine);
  l.color = mix(l.color, uColors[2], label * spine * step(0.4, g));
  l.normal = normalize(q + vec3(-q.z, 0.0, q.x) * (f.x - 0.5) * 0.5 * spine);
  l.gloss = 0.4 * spine;
  l.glow = cover * spine * lit * 1.3;
  l.night = uColors[2] * spine * step(0.86, h) * 0.5;
}`;
