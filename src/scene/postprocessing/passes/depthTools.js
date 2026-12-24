/** Shared by the contact shading and the pass that applies it. `lens` = (tan half fov x, tan half fov y, near, far). */
export const DEPTH_TOOLS = /* glsl */ `
uniform vec4 lens;
/** Distance in front of the camera, in meters, from a depth buffer value. */
float metersAt(float depth) { return lens.z * lens.w / (lens.w - depth * (lens.w - lens.z)); }
/** Square-root scale: most of the 16 bits go to what is close. */
vec2 packMeters(float m) {
  float v = sqrt(clamp(m / lens.w, 0.0, 1.0)) * 255.0;
  return vec2(floor(v) / 255.0, fract(v));
}
float unpackMeters(vec2 p) {
  float v = p.x + p.y / 255.0;
  return v * v * lens.w;
}`;
