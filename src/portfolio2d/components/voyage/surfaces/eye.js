/** The planet that looks back: its iris follows the pointer. */
export const eye = /* glsl */ `
void surface(vec3 q, float px, inout Look l) {
  vec3 g = uGaze;
  float a = acos(clamp(dot(q, g), -1.0, 1.0));
  vec3 t = normalize(cross(g, vec3(0, 1, 0.001))); vec3 b = cross(g, t);
  float ang = atan(dot(q, b), dot(q, t));
  float aa = px + 0.004;
  float id; float gap;
  cellOf(q, 700.0, id, gap);
  float plate = smoothstep(0.03, 0.09, gap);
  float veins = smoothstep(0.62, 0.8, fbm(q * 7.0));
  l.color = uColors[0] * (0.72 + 0.2 * hash1(id)) * (0.6 + 0.4 * plate);
  l.color = mix(l.color, uColors[2], veins * 0.25);
  l.gloss = 0.8;
  float iris = 1.0 - smoothstep(0.62 - aa, 0.62 + aa, a);
  float open = 0.2 + 0.03 * sin(uTime * 0.7) + 0.05 * uTintAmount;
  float pupil = 1.0 - smoothstep(open - aa, open + aa, a);
  float fiber = noise(vec3(cos(ang), sin(ang), 0.0) * 14.0 + a * 3.0) * 0.6 + noise(vec3(cos(ang), sin(ang), 0.3) * 34.0) * 0.4;
  float star = khatam(vec2(cos(ang), sin(ang)) * a);
  vec3 ic = mix(uColors[1], uColors[2], smoothstep(0.28, 0.6, a + (fiber - 0.5) * 0.18));
  ic *= 0.45 + 1.1 * fiber;
  ic += uColors[1] * (1.0 - smoothstep(0.0, 0.02, abs(star - open - 0.05))) * 0.9;
  l.color = mix(l.color, ic, iris);
  l.color = mix(l.color, uColors[3], max(pupil, iris * smoothstep(0.54, 0.62, a)));
  l.glow = ic * iris * (1.0 - pupil) * 0.55;
  float scan = smoothstep(0.02, 0.0, abs(dot(q, vec3(0, 1, 0)) - sin(uTime * 0.6) * 0.95));
  l.glow += uColors[1] * scan * 0.5;
  l.normal = normalize(mix(q, g, iris * 0.35));
}`;
