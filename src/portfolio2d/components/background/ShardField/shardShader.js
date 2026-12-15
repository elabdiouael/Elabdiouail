/**
 * Shard field shader. Each instance reads its place in formation A and B from
 * float textures, spins with its part, flies out on a staggered arc between
 * the two, explodes with uChaos, parts around the pointer, rings out from a
 * click shockwave and glows additively on the dark stage.
 */
export const shardVertex = /* glsl */ `
  uniform sampler2D uPos;
  uniform sampler2D uDir;
  uniform float uRowA, uRowB, uMix, uTime, uChaos, uStagger, uFly;
  uniform vec4 uSpinA[4];
  uniform vec4 uSpinB[4];
  uniform vec4 uXformA; // offset xyz + scale
  uniform vec4 uXformB;
  uniform vec3 uPointer;
  uniform float uPointerOn, uPointerR, uPointerPush;
  uniform vec3 uShockPos;
  uniform float uShockT;
  uniform vec3 uPal[4];
  uniform vec3 uTint;
  uniform float uTintAmt;
  attribute float aId;
  attribute vec4 aSeed;
  varying vec3 vColor;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vFade;

  vec3 rotAxis(vec3 p, vec3 k, float a) {
    float c = cos(a), s = sin(a);
    return p * c + cross(k, p) * s + k * dot(k, p) * (1.0 - c);
  }

  void place(float row, vec4 spin[4], vec4 xf, out vec3 p, out vec3 d, out float ci) {
    vec4 sp = texelFetch(uPos, ivec2(int(aId), int(row)), 0);
    vec4 sd = texelFetch(uDir, ivec2(int(aId), int(row)), 0);
    vec4 s = spin[int(sp.w + 0.5)];
    float a = s.w * uTime;
    vec3 k = normalize(s.xyz + vec3(1e-5));
    p = rotAxis(sp.xyz, k, a) * xf.w + xf.xyz;
    d = rotAxis(sd.xyz, k, a);
    ci = sd.w;
  }

  void main() {
    vec3 pA, dA, pB, dB;
    float cA, cB;
    place(uRowA, uSpinA, uXformA, pA, dA, cA);
    place(uRowB, uSpinB, uXformB, pB, dB, cB);

    float t = clamp((uMix - aSeed.x * uStagger) / (1.0 - uStagger), 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 rnd = normalize(aSeed.yzw * 2.0 - 1.0 + vec3(1e-4));
    vec3 pos = mix(pA, pB, t) + rnd * sin(3.14159 * t) * uFly * (0.4 + aSeed.y);
    vec3 dir = normalize(mix(dA, dB, t) + rnd * sin(3.14159 * t) + vec3(1e-4));

    // Idle shimmer.
    pos += rnd * sin(uTime * (0.6 + aSeed.y) + aSeed.z * 6.2831) * 0.025;

    // Chaos: everything flies to a slowly turning cloud.
    vec3 wild = rotAxis(rnd * (3.5 + aSeed.x * 6.5), normalize(vec3(0.3, 1.0, 0.2)), uTime * 0.4 + aSeed.w);
    pos = mix(pos, wild, uChaos);
    dir = normalize(mix(dir, rnd, uChaos));

    // Pointer parting.
    vec2 dv = pos.xy - uPointer.xy;
    float dl = length(dv) + 1e-4;
    float pf = exp(-(dl * dl) / (uPointerR * uPointerR)) * uPointerOn;
    pos.xy += dv / dl * pf * uPointerPush;
    pos.z += pf * 0.8;

    // Click shockwave: a ring expanding from uShockPos.
    float sd = length(pos.xy - uShockPos.xy);
    float ring = exp(-pow((sd - uShockT * 7.0) * 2.2, 2.0)) * exp(-uShockT * 1.6) * step(0.0, uShockT);
    pos += vec3(normalize(pos.xy - uShockPos.xy + 1e-4), 0.6) * ring * 0.9;

    // Orient the shard along its direction, rolling slowly for glints.
    vec3 yv = dir;
    vec3 up = abs(yv.z) < 0.95 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
    vec3 xv = normalize(cross(up, yv));
    vec3 zv = cross(yv, xv);
    float roll = uTime * (aSeed.w - 0.5) * 1.6 + aSeed.z * 6.2831;
    xv = rotAxis(xv, yv, roll);
    zv = rotAxis(zv, yv, roll);
    float len = 0.55 + aSeed.w * 0.9;
    vec3 l = position * vec3(1.0, len, 1.0);
    vec3 world = xv * l.x + yv * l.y + zv * l.z + pos;

    vec4 mv = modelViewMatrix * vec4(world, 1.0);
    vNormal = normalize(normalMatrix * (xv * normal.x + yv * normal.y + zv * normal.z));
    vView = normalize(-mv.xyz);
    vec3 col = mix(uPal[int(cA + 0.5)], uPal[int(cB + 0.5)], t);
    vColor = mix(col, uTint, uTintAmt * (0.35 + 0.65 * aSeed.x)) * (1.0 + ring * 2.5 + pf * 1.2);
    vFade = clamp(1.0 - (-mv.z - 6.0) / 14.0, 0.15, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;

export const shardFragment = /* glsl */ `
  uniform float uGlow;
  varying vec3 vColor;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vFade;
  void main() {
    vec3 n = normalize(vNormal);
    float facing = abs(dot(n, vView));
    float rim = pow(1.0 - facing, 2.0);
    float key = max(dot(n, normalize(vec3(-0.4, 0.7, 0.6))), 0.0);
    vec3 c = vColor * (0.35 + 0.55 * key + 1.4 * rim);
    gl_FragColor = vec4(c * uGlow * vFade, 1.0);
  }
`;
