import { SCENE_CONFIG } from '@/config/scene.config';

const { contrast, saturation, whiteBalance, vignetteOffset, vignetteDarkness } = SCENE_CONFIG.postprocessing;
const glsl = (n) => Number(n).toFixed(4);

/**
 * The museum's film look on a display-space color: white balance, a soft S-curve and
 * saturation. The curve maps 0..1 onto 0..1, so shadows never go negative (a linear
 * contrast turned dark saturated pixels solid black). Guarded: Lite also puts it in
 * three's own tone mapping chunk (DirectRender.jsx).
 */
export const FILM_LOOK = /* glsl */ `
#ifndef FILM_LOOK
#define FILM_LOOK
vec3 filmLook(vec3 c) {
  c = clamp(c * vec3(${whiteBalance.map(glsl).join(', ')}), 0.0, 1.0);
  c = mix(c, c * c * (3.0 - 2.0 * c), ${glsl(contrast)});
  return clamp(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, ${glsl(saturation)}), 0.0, 1.0);
}
#endif`;

/** Darkening towards the corners, for a display-space color (a lens does it in linear light, hence the power). */
export const VIGNETTE = /* glsl */ `
float vignette(vec2 uv) {
  float d = distance(uv, vec2(0.5)) * ${glsl(vignetteDarkness + vignetteOffset)};
  return pow(1.0 - smoothstep(${glsl(vignetteOffset * 0.799)}, 0.8, d), 1.0 / 2.2);
}`;

/** Fine monochrome grain, strongest in the mid-tones. It also hides the steps of an 8-bit screen. */
export const GRAIN = /* glsl */ `
uniform float grain;
uniform float grainSeed;
vec3 addGrain(vec3 c, vec2 pixel) {
  float n = fract(52.9829189 * fract(dot(pixel + grainSeed * 5.588238, vec2(0.06711056, 0.00583715)))) - 0.5;
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  return c + n * (1.0 / 255.0 + grain * l * (1.0 - l) * 4.0);
}`;
