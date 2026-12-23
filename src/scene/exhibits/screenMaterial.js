import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { MOTIF_GLSL, motifIndex } from './previewMotifs';

/** Shared clock of every preview (advanced by VideoExhibitDriver, frozen for reduced motion). */
export const PREVIEW_TIME = { value: 0 };

const DRAW = /* glsl */ `#include <map_fragment>
  if (uPreview > 0.5) {
    vec2 p = (vMapUv - vec2(0.745, 0.54)) * vec2(16.0 / 9.0, 1.0) * 2.2;
    float clear = smoothstep(0.55, 0.68, vMapUv.x + 0.12 * step(vMapUv.y, 0.36)); // never over the title block
    float ink = clamp(previewMotif(uMotif, p, uPreviewTime), 0.0, 1.5) * clear;
    vec3 glow = uAccent * (0.32 * exp(-dot(p, p) * 1.1) * (0.85 + 0.15 * sin(uPreviewTime * 0.7)));
    float leak = smoothstep(0.35, 0.0, abs(vMapUv.x - 0.2 - 1.2 * fract(uPreviewTime * 0.03) + (vMapUv.y - 0.5) * 0.35));
    diffuseColor.rgb += (glow + mix(uAccent, vec3(1.0), 0.45) * ink * 0.6 + uAccent * leak * 0.06) * opacity * uBrightness;
    float progress = step(vMapUv.y, 0.008) * step(vMapUv.x, fract(uPreviewTime / uProgress));
    diffuseColor.rgb += mix(uAccent, vec3(1.0), 0.3) * progress;
  }`;

/**
 * Self-lit picture of a project screen: the static title card (or the live video)
 * with, for previews, the project's motif animated in the shader.
 */
export function createScreenMaterial(brightness = SCENE_CONFIG.station.screenEmissive) {
  const uniforms = {
    uPreview: { value: 1 },
    uMotif: { value: 0 },
    uPreviewTime: PREVIEW_TIME,
    uAccent: { value: new THREE.Color() },
    uBrightness: { value: brightness },
    uProgress: { value: SCENE_CONFIG.station.previewSeconds },
  };
  const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(brightness), fog: false });
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float uPreview;
uniform int uMotif;
uniform float uPreviewTime;
uniform vec3 uAccent;
uniform float uBrightness;
uniform float uProgress;
${MOTIF_GLSL}`)
      .replace('#include <map_fragment>', DRAW);
  };
  mat.customProgramCacheKey = () => 'project-screen';
  mat.userData.show = (exhibit, texture) => {
    const recompile = !mat.map !== !texture;
    mat.map = texture;
    uniforms.uPreview.value = texture?.isVideoTexture ? 0 : 1;
    uniforms.uMotif.value = motifIndex(exhibit.motif);
    uniforms.uAccent.value.set(exhibit.accentColor).lerp(new THREE.Color('#ffffff'), 0.25);
    if (recompile) mat.needsUpdate = true;
  };
  return mat;
}
