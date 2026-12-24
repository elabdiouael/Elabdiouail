/** A sea of blood cells with a heartbeat; the radar calls from three places. */
export const blood = /* glsl */ `
float beat() { float t = fract(uTime * 0.85); return exp(-t * 9.0) + 0.6 * exp(-abs(t - 0.24) * 16.0); }
float call(vec3 q, vec3 site, float at) {
  float t = fract(uTime * 0.22 + at);
  float d = acos(clamp(dot(q, normalize(site)), -1.0, 1.0));
  return smoothstep(0.045, 0.0, abs(d - t * 1.5)) * (1.0 - t) + smoothstep(0.05, 0.02, d);
}
void surface(vec3 q, float px, inout Look l) {
  vec3 p = normalize(q + 0.05 * (vec3(noise(q * 3.0 + uTime * 0.12), noise(q * 3.0 + 9.0 - uTime * 0.1), noise(q * 3.0 + 21.0)) - 0.5));
  float id; float gap;
  vec3 c = cellOf(p, 420.0, id, gap);
  float d = length(inCell(p, c, 420.0));
  float aa = px * 10.0 + 0.03;
  float disc = 1.0 - smoothstep(0.78 - aa, 0.78 + aa, d);
  float dimple = smoothstep(0.62, 0.1, d);
  float h = hash1(id);
  l.color = mix(uColors[0] * 0.5, mix(uColors[1], uColors[2], h * 0.35), disc);
  l.color *= 1.0 - 0.45 * dimple * disc;
  l.normal = normalize(q + (p - c) * 5.0 * disc * smoothstep(0.35, 0.75, d));
  l.gloss = 0.6 * disc;
  float calls = call(q, vec3(0.5, 0.4, 0.8), 0.0) + call(q, vec3(-0.7, -0.1, 0.6), 0.37) + call(q, vec3(0.1, -0.6, -0.7), 0.7);
  l.glow = uColors[3] * calls * 0.8 + uColors[1] * beat() * 0.35 + uColors[2] * near(q) * 0.7;
  l.night = uColors[1] * disc * 0.12;
}`;
