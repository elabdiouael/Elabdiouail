import { ATMOSPHERE } from '@/config/atmosphere.config';

/** Shared time uniform so every swaying plant updates with one write per frame. */
export const windUniforms = { uWindTime: { value: 0 } };

/**
 * Adds a GPU vertex-shader wind sway to every mesh under `root`
 * (materials are cloned so indoor uses of the same scan stay still).
 * Sway ramps with world height above `baseY` and phase-shifts across space.
 * Returns a cleanup that restores the original materials and disposes the clones.
 */
export function applyWindSway(root, baseY = 0) {
  const { strength, speed, rampHeight } = ATMOSPHERE.wind;
  const clones = [];
  root.traverse((obj) => {
    if (!obj.isMesh || obj.userData.windApplied) return;
    obj.userData.windApplied = true;
    const original = obj.material;
    const material = original.clone();
    clones.push({ obj, original, material });
    // Per-plant base height is a uniform so every swaying material shares one program.
    const base = { value: baseY };
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = windUniforms.uWindTime;
      shader.uniforms.uWindBase = base;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uWindTime;\nuniform float uWindBase;')
        .replace(
          '#include <project_vertex>',
          `vec4 windWorld = modelMatrix * vec4(transformed, 1.0);
  float windK = clamp((windWorld.y - uWindBase) / ${rampHeight.toFixed(3)}, 0.0, 1.0);
  windK *= windK;
  float windT = uWindTime * ${speed.toFixed(3)};
  vec3 windOffset = vec3(
    sin(windT + windWorld.x * 0.35 + windWorld.z * 0.2) + 0.35 * sin(windT * 2.3 + windWorld.y * 1.7),
    0.0,
    cos(windT * 0.8 + windWorld.z * 0.3) * 0.6
  ) * ${strength.toFixed(3)} * windK;
  transformed += (inverse(modelMatrix) * vec4(windOffset, 0.0)).xyz;
  #include <project_vertex>`
        );
    };
    material.customProgramCacheKey = () => 'wind-sway';
    obj.material = material;
  });
  return () =>
    clones.forEach(({ obj, original, material }) => {
      obj.material = original;
      obj.userData.windApplied = false;
      material.dispose();
    });
}
