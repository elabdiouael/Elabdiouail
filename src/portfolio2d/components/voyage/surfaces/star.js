/** A small sun, boiling. It gives its own light. */
export const star = /* glsl */ `
void surface(vec3 q, float px, inout Look l) {
  float t = uTime * 0.08;
  float a = fbm(q * 3.2 + vec3(t, -t, t * 0.6));
  float b = fbm(q * 7.0 + a * 2.4 - t * 1.6);
  float grain = 1.0 - abs(2.0 * b - 1.0);
  vec3 c = mix(uColors[2], uColors[1], smoothstep(0.25, 0.6, a));
  c = mix(c, uColors[0], smoothstep(0.55, 0.95, grain));
  c = mix(c, uColors[3], smoothstep(0.92, 1.0, grain) * 0.8 + near(q) * 0.5);
  l.color = vec3(0.0);
  l.glow = c * (0.75 + 0.5 * grain);
}`;
