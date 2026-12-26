import { CARPET } from '@/config/carpet.config';
import { patchMaterial } from '@/scene/materials/patchMaterial';

const { size: [W, L], ripple: R } = CARPET;
const f = (n) => n.toFixed(4);

/** Height of the cloth: waves running from head to tail, stronger at the rim, both ends turned up. */
const HEIGHT = /* glsl */ `
uniform float uWave;
uniform float uClock;
float carpetHeight(vec2 p) {
  float along = p.y / ${f(L / 2)};
  float rim = 0.35 + 0.65 * max(abs(along), abs(p.x) / ${f(W / 2)});
  float waves = sin(p.y * ${f(R.waves)} + uClock * ${f(R.speed)} + p.x * 1.1) + 0.35 * sin(p.x * 7.0 - uClock * ${f(R.speed * 0.7)} + p.y * 2.3);
  return waves * ${f(R.height)} * uWave * rim + pow(abs(along), 5.0) * ${f(R.curl)} * (0.6 + 0.4 * uWave);
}`;

/** Makes a flat carpet material ripple. `uniforms` = { uWave: strength 0..1, uClock: seconds }, used live. */
export function attachRipple(material, uniforms) {
  return patchMaterial(material, 'carpet', (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${HEIGHT}`)
      .replace('#include <beginnormal_vertex>', /* glsl */ `
        float carpetY = carpetHeight(position.xz);
        vec3 objectNormal = normalize(vec3(
          carpetY - carpetHeight(position.xz + vec2(0.02, 0.0)),
          0.02,
          carpetY - carpetHeight(position.xz + vec2(0.0, 0.02))
        ));`)
      .replace('#include <begin_vertex>', 'vec3 transformed = position + vec3(0.0, carpetHeight(position.xz), 0.0);');
  });
}
