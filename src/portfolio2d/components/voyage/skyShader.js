/** The space around a world: a deep colour, a slow cloud of its middle colour, and light from its sun. */
export const skyVertex = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }`;

export const skyFragment = /* glsl */ `
uniform vec3 uSky[3];
uniform vec3 uSun;
uniform vec2 uDrift;
uniform float uAspect;
uniform float uTime;
uniform float uWarp;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 5.3; a *= 0.5; }
  return v;
}
void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec2 w = p * 1.5 + uDrift;
  float bend = fbm(w + uTime * 0.012);
  float cloud = fbm(w + vec2(bend * 1.9, -bend * 1.4) + 2.7);
  float sun = exp(-length(p - uSun.xy * vec2(0.95, 0.62)) * 1.9);
  vec3 col = mix(uSky[0], uSky[1], smoothstep(0.32, 0.86, cloud) * 0.85 + sun * 0.35);
  col += uSky[2] * (pow(smoothstep(0.5, 0.95, cloud), 2.0) * 0.16 + sun * sun * 0.28);
  // In flight the light gathers ahead.
  col += mix(uSky[1], uSky[2], 0.5) * exp(-length(p) * 4.5) * uWarp * 0.7;
  col *= mix(0.62, 1.0, smoothstep(1.15, 0.2, length(p * vec2(0.85, 1.0))));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 160.0;
}`;
