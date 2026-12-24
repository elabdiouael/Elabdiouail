/** Home at daybreak: seas, land, clouds, and the cities still lit on the night side. */
export const home = /* glsl */ `
void surface(vec3 q, float px, inout Look l) {
  float land = fbm(q * 2.6 + 3.7) + 0.35 * (fbm(q * 9.0) - 0.5);
  float coast = smoothstep(0.5, 0.53, land);
  float dry = smoothstep(0.45, 0.6, fbm(q * 4.0 + 11.0));
  float cloud = smoothstep(0.52, 0.78, fbm(q * vec3(4.0, 7.0, 4.0) + fbm(q * 5.0 + uTime * 0.01) * 1.6 + vec3(uTime * 0.012, 0, 0)));
  l.color = mix(uColors[0] * (0.7 + 0.5 * land), mix(uColors[1], uColors[2], dry), coast);
  l.color = mix(l.color, uColors[3], cloud * 0.85);
  l.gloss = (1.0 - coast) * (1.0 - cloud);
  float id; float gap;
  vec3 c = cellOf(q, 22000.0, id, gap);
  float town = smoothstep(0.6, 0.0, length(inCell(q, c, 22000.0))) * step(0.72, hash1(id)) * smoothstep(0.45, 0.7, noise(q * 9.0));
  l.night = vec3(1.0, 0.72, 0.36) * town * coast * (1.0 - cloud) * 2.2;
  l.glow = uColors[3] * near(q) * 0.12;
}`;
