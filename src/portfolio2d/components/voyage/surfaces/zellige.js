/** A planet laid in zellige. Tiles light up under the pointer, and at night like windows. */
export const zellige = /* glsl */ `
void surface(vec3 q, float px, inout Look l) {
  float id; float gap;
  vec3 c = cellOf(q, uCells, id, gap);
  vec2 u = inCell(q, c, uCells);
  float aa = px * sqrt(uCells) * 0.5 + 0.012;
  float s = khatam(u);
  float h = hash1(id + 3.0); float g = hash1(id * 1.7 + 9.0);
  vec3 star = h < 0.46 ? uColors[0] : h < 0.76 ? uColors[1] : uColors[2];
  vec3 heart = h < 0.76 ? uColors[3] : uColors[0];
  float inStar = 1.0 - smoothstep(0.6 - aa, 0.6 + aa, s);
  float inHeart = 1.0 - smoothstep(0.25 - aa, 0.25 + aa, s);
  float joint = max(1.0 - smoothstep(0.035, 0.035 + aa * 2.0, gap), 1.0 - smoothstep(0.03, 0.03 + aa * 1.5, abs(s - 0.62)));
  joint = max(joint, 1.0 - smoothstep(0.02, 0.02 + aa * 1.5, abs(s - 0.27)));
  l.color = mix(uColors[3] * (0.72 + 0.28 * g), star * (0.75 + 0.5 * g), inStar);
  l.color = mix(l.color, heart, inHeart);
  l.color *= 1.0 - 0.72 * joint;
  l.gloss = 0.85 * (1.0 - joint);
  l.normal = normalize(q + (vec3(hash1(id), hash1(id + 5.0), hash1(id + 11.0)) - 0.5) * 0.17);
  float lit = near(c);
  l.glow = star * lit * (0.5 + inStar) * 1.5 + uColors[2] * joint * (lit * 1.6 + 0.05);
  l.night = star * inStar * step(0.55, g) * (0.5 + 0.5 * sin(uTime * (0.4 + g) + id)) * 0.9;
}`;
