import { patchMaterial } from '@/scene/materials/patchMaterial';

const FACE = /* glsl */ `
uniform float uTime, uBlink, uTalk, uHappy, uThink;
uniform vec3 uEyes;
float roundBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float ink(float d) { float w = fwidth(d) + 1e-4; return 1.0 - smoothstep(-w, w, d); }
/** Light drawn on the black glass, p.x in [-1.7, 1.7], p.y in [-1, 1]. */
float robotFace(vec2 p) {
  vec2 e = vec2(abs(p.x) - 0.58, p.y - 0.12 - 0.12 * uThink);
  float open = roundBox(e, vec2(0.17, mix(0.34, 0.03, uBlink)), min(0.17, mix(0.17, 0.03, uBlink)));
  vec2 a = e - vec2(0.0, -0.16);
  float smile = max(abs(length(a) - 0.25) - 0.075, -a.y);
  float eyes = mix(ink(open), ink(smile), smoothstep(0.35, 0.65, uHappy));
  float wave = p.y + 0.58 - 0.1 * uTalk * sin(p.x * 17.0 + uTime * 21.0) * sin(uTime * 7.3 + p.x * 3.0);
  float mouth = ink(abs(wave) - 0.035) * ink(abs(p.x) - 0.36) * smoothstep(0.05, 0.4, uTalk);
  float dots = 0.0;
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    dots += ink(length(p - vec2((k - 1.0) * 0.26, -0.56)) - 0.065) * (0.35 + 0.65 * step(0.0, sin(uTime * 5.0 - k * 1.1)));
  }
  return max(eyes, max(mouth, dots * uThink));
}`;

/**
 * Turns a glossy black visor into the robot's face: rounded outline (cut from the
 * sphere patch by its UVs) with soft emissive eyes, a talking mouth, thinking dots.
 */
export function attachRobotFace(mat, uniforms) {
  mat.defines = { ...mat.defines, USE_UV: '' };
  return patchMaterial(mat, 'robot-face', (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${FACE}`)
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `#include <emissivemap_fragment>
  {
    vec2 facePoint = (vUv - 0.5) * vec2(3.4, 2.0);
    if (roundBox(facePoint, vec2(1.7, 1.0), 0.78) > 0.0) discard;
    totalEmissiveRadiance += uEyes * robotFace(facePoint);
  }`,
      );
  });
}
