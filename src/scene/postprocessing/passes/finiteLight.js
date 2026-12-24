import { SCENE_CONFIG } from '@/config/scene.config';

/**
 * Light a pass can calculate with. One pixel without a real value (a shader that divided by zero
 * on some graphics card gives "not a number", or a light no lamp has) would otherwise be spread
 * by the bloom into a large black square or a white glare. Such a pixel counts as dark.
 */
export const FINITE_LIGHT = /* glsl */ `
vec3 finiteLight(vec3 c) {
  bool real = !any(isnan(c)) && all(lessThan(c, vec3(${SCENE_CONFIG.postprocessing.brightestLight.toFixed(1)})));
  return real ? max(c, 0.0) : vec3(0.0);
}`;
