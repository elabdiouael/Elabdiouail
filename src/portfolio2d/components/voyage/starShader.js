/**
 * Stars in a box that travels with the ship. Each is a square on screen from where the star is
 * to where it was a moment ago: a point at rest, a streak of light in flight.
 */
export const starVertex = /* glsl */ `
attribute vec4 aSeed;
uniform vec3 uBox;
uniform vec3 uMove;
uniform vec2 uView;
uniform float uSize;
uniform float uTime;
uniform vec3 uColors[3];
varying vec3 vColor;
varying vec2 vAt;
void main() {
  vec3 p = mod(aSeed.xyz * uBox - cameraPosition, uBox) - uBox * vec3(0.5, 0.5, 1.0);
  mat3 look = mat3(viewMatrix);
  vec3 head = look * p;
  vec3 tail = look * (p + uMove);
  tail.z = min(tail.z, -0.6);
  vec4 h = projectionMatrix * vec4(head, 1.0);
  vec4 t = projectionMatrix * vec4(tail, 1.0);
  vec2 a = h.xy / h.w * uView; vec2 b = t.xy / t.w * uView;
  vec2 along = b - a;
  float len = length(along);
  along = len > 0.5 ? along / len : vec2(1.0, 0.0);
  float far = -head.z / uBox.z;
  float r = uSize * (0.55 + 1.3 * aSeed.w * aSeed.w) * (1.25 - 0.6 * far);
  vec2 at = mix(a, b, position.x * 0.5 + 0.5) + along * position.x * r + vec2(-along.y, along.x) * position.y * r;
  float blink = 0.75 + 0.25 * sin(uTime * (0.6 + aSeed.w * 2.0) + aSeed.x * 40.0);
  float fade = smoothstep(1.0, 0.8, far) * smoothstep(0.0, 0.05, far);
  vColor = uColors[int(aSeed.w * 2.99)] * blink * fade * (0.5 + 0.5 * aSeed.w) / (1.0 + len / (r * 26.0));
  vAt = position.xy;
  gl_Position = head.z > -0.6 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(at / uView, 0.0, 1.0);
}`;

export const starFragment = /* glsl */ `
varying vec3 vColor;
varying vec2 vAt;
void main() {
  float d = 1.0 - smoothstep(0.1, 1.0, abs(vAt.y));
  float ends = 1.0 - smoothstep(0.55, 1.0, abs(vAt.x));
  gl_FragColor = vec4(vColor * d * ends, 1.0);
  #include <colorspace_fragment>
}`;
