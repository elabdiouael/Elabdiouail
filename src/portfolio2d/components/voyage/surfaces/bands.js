/** Gas giant: slow bands sheared by storms. */
export const bands = /* glsl */ `
void surface(vec3 q, float px, inout Look l) {
  vec3 w = q * vec3(1.6, 5.0, 1.6);
  float warp = fbm(w + vec3(uTime * 0.03, 0.0, 0.0)) - 0.5;
  float b = q.y * 9.0 + warp * 2.6 + near(q) * 1.4;
  float a = 0.5 + 0.5 * sin(b * 1.7);
  float c = 0.5 + 0.5 * sin(b * 4.1 + 1.3);
  l.color = mix(uColors[0], uColors[1], smoothstep(0.15, 0.85, a));
  l.color = mix(l.color, uColors[2], smoothstep(0.55, 1.0, c) * 0.6);
  l.color = mix(l.color, uColors[3], smoothstep(0.7, 1.0, 1.0 - a) * 0.6);
  l.color *= 0.85 + 0.3 * noise(q * vec3(8.0, 40.0, 8.0) + warp * 6.0);
  l.glow = uColors[2] * near(q) * 0.35;
}`;
