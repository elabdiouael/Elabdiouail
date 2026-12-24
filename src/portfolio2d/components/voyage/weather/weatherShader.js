/** The shapes, by number: see WEATHER.worlds[…].kind. */
export const KINDS = ['chip', 'row', 'dial', 'cell', 'frame', 'ember', 'dust', 'sand', 'page', 'petal', 'lantern'];

/** Small things in a room that travels with the visitor; one that leaves on a side comes back on the other. */
export const weatherVertex = /* glsl */ `
attribute vec4 aSeed;
uniform vec3 uBox;
uniform vec3 uCarried;
uniform vec3 uColors[4];
uniform float uSize;
uniform float uStretch;
uniform float uTumble;
uniform float uSway;
uniform float uTime;
uniform float uHush;
uniform bool uUpright;
varying vec2 vAt;
varying vec3 vColor;
varying float vSeed;
varying float vFade;
varying float vFacing;

mat3 turnAbout(vec3 k, float a) {
  float c = cos(a); float s = sin(a);
  return mat3(c + k.x * k.x * (1.0 - c), k.y * k.x * (1.0 - c) + k.z * s, k.z * k.x * (1.0 - c) - k.y * s,
    k.x * k.y * (1.0 - c) - k.z * s, c + k.y * k.y * (1.0 - c), k.z * k.y * (1.0 - c) + k.x * s,
    k.x * k.z * (1.0 - c) + k.y * s, k.y * k.z * (1.0 - c) - k.x * s, c + k.z * k.z * (1.0 - c));
}

void main() {
  float own = 0.65 + 0.7 * aSeed.w;
  vec3 p = mod(aSeed.xyz * uBox + uCarried * own - cameraPosition, uBox) - uBox * vec3(0.5, 0.5, 1.0);
  p.x += sin(uTime * (0.4 + aSeed.y * 0.5) + aSeed.z * 40.0) * uSway;
  vec3 q = vec3(position.x * uStretch, position.y, 0.0) * uSize * (0.6 + 0.8 * aSeed.y);
  vec3 axis = normalize(aSeed.zxy - 0.5 + vec3(0.01, 0.02, 0.0));
  mat3 r = turnAbout(axis, uTumble * (uTime * own + aSeed.x * 30.0));
  vFacing = uTumble > 0.0 ? (r * vec3(0.0, 0.0, 1.0)).z : 1.0;
  float far = -p.z / uBox.z;
  vec2 rim = 1.0 - smoothstep(0.86, 1.0, abs(p.xy) / (uBox.xy * 0.5));
  vFade = smoothstep(0.12, 0.26, far) * smoothstep(1.0, 0.82, far) * rim.x * rim.y;
  vAt = position.xy;
  vSeed = aSeed.w;
  vColor = uColors[int(aSeed.x * 3.99)];
  gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * p + (uTumble > 0.0 ? mat3(viewMatrix) * (r * q) : q), 1.0);
  // Faint behind the words: on the left, or in the lower part of an upright screen.
  vec2 at = gl_Position.xy / gl_Position.w;
  float words = uUpright ? smoothstep(0.4, 0.15, at.y) : smoothstep(0.05, -0.2, at.x);
  vFade *= 1.0 - words * uHush;
}`;

export const weatherFragment = /* glsl */ `
uniform int uKind;
uniform float uStretch;
uniform float uTime;
uniform float uFade;
varying vec2 vAt;
varying vec3 vColor;
varying float vSeed;
varying float vFade;
varying float vFacing;

float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float fill(float d) { float w = fwidth(d) + 1e-4; return 1.0 - smoothstep(-w, w, d); }
float star(vec2 p) { vec2 a = abs(p); return min(max(a.x, a.y), (a.x + a.y) * 0.7071) - 0.66; }

void main() {
  vec2 p = vAt;
  vec3 c = vColor * (0.62 + 0.5 * abs(vFacing));
  float a = 0.0;
  if (uKind == 0) { // a chip of zellige
    float d = star(p);
    a = fill(d);
    c *= mix(1.0, 0.55, fill(abs(d + 0.26) - 0.035));
    c = mix(c, vec3(1.0, 0.95, 0.86), fill(d + 0.34) * 0.8);
  } else if (uKind == 1) { // a row of the ledger, read cell by cell
    vec2 q = vec2(p.x * uStretch, p.y);
    float cell = floor((q.x + uStretch) / 1.5);
    float gap = abs(fract((q.x + uStretch) / 1.5) - 0.5) * 1.5;
    float lit = step(fract(sin(cell * 12.9 + vSeed * 78.2) * 43758.5), 0.72);
    float now = smoothstep(1.2, 0.0, abs(cell - mod(uTime * (3.0 + vSeed * 4.0), uStretch * 1.6)));
    a = fill(box(vec2(gap, q.y), vec2(0.5, 0.42)) - 0.08) * (0.25 + 0.45 * lit + 0.5 * now);
  } else if (uKind == 2) { // a gauge, filled by its score
    float d = abs(length(p) - 0.76) - 0.12;
    float turn = atan(p.x, -p.y) / 6.2832 + 0.5;
    a = fill(d) * step(0.12, turn) * step(turn, 0.88) * mix(0.28, 1.0, step(turn, 0.12 + 0.76 * (0.4 + 0.6 * vSeed)));
  } else if (uKind == 3) { // a red cell: thin in the middle
    float d = length(p);
    a = fill(d - 0.94) * 0.92;
    c *= mix(0.5, 1.15, smoothstep(0.1, 0.62, d)) * mix(1.0, 0.7, smoothstep(0.8, 0.95, d));
    c += vec3(1.0, 0.7, 0.66) * 0.35 * smoothstep(0.3, 0.0, length(p - vec2(-0.42, 0.45)));
  } else if (uKind == 4) { // the corners a camera draws around what it has found
    vec2 q = abs(p);
    float edge = fill(abs(box(p, vec2(0.86))) - 0.05);
    float seen = step(0.5, fract(uTime * 0.22 + vSeed * 7.0));
    a = edge * step(0.42, min(q.x, q.y)) * (0.45 + 0.55 * seen) + fill(length(p) - 0.09) * seen;
  } else if (uKind == 5) { // an ember
    float d = length(p);
    a = (exp(-d * d * 9.0) + 0.35 * exp(-d * d * 2.6)) * (1.0 - smoothstep(0.8, 1.0, d)) * (0.65 + 0.35 * sin(uTime * (3.0 + vSeed * 6.0) + vSeed * 50.0));
    c = mix(c, vec3(1.0, 0.95, 0.8), exp(-d * d * 22.0));
  } else if (uKind == 6) { // moon dust
    a = 1.0 - smoothstep(0.15, 1.0, length(p));
  } else if (uKind == 7) { // sand on the wind
    a = (1.0 - smoothstep(0.1, 1.0, abs(p.y))) * smoothstep(-1.0, 0.7, p.x) * (1.0 - smoothstep(0.7, 1.0, p.x)) * 0.75;
  } else if (uKind == 8) { // a loose page
    float line = fill(abs(fract(p.y * 3.4) - 0.5) - 0.13) * step(abs(p.x), 0.5) * step(abs(p.y), 0.72);
    a = fill(box(p, vec2(0.68, 0.92)));
    c = mix(c, c * 0.45, line * 0.8);
  } else if (uKind == 9) { // a petal
    vec2 q = vec2(p.x * 1.5, p.y);
    float d = max(length(q - vec2(0.62, 0.0)), length(q + vec2(0.62, 0.0))) - 1.14;
    a = fill(d);
    c *= 0.72 + 0.4 * smoothstep(-0.9, 0.7, p.y) + 0.18 * exp(-abs(p.x) * 22.0);
  } else { // a lantern, lit
    float glass = box(p, vec2(0.36 + 0.14 * cos(p.y * 2.4), 0.5));
    float roof = max(abs(p.x) - (0.78 - p.y) * 1.1, 0.46 - p.y);
    float glow = exp(-dot(p, p) * 3.2) * (1.0 - smoothstep(0.75, 1.0, length(p)));
    float bars = fill(abs(abs(p.x) - 0.2) - 0.025) + fill(abs(p.y) - 0.025);
    float body = fill(glass);
    a = max(max(body, fill(roof)), glow * 0.6);
    c = mix(vColor * 0.95, vec3(1.0, 0.96, 0.82), body * exp(-dot(p, p) * 9.0));
    c = mix(c, vec3(0.17, 0.09, 0.05), clamp(body * bars + fill(roof), 0.0, 1.0) * 0.85);
  }
  a *= vFade * uFade;
  if (a < 0.004) discard;
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
}`;
