'use client';

import { useLayoutEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

const { contrast, saturation, whiteBalance } = SCENE_CONFIG.postprocessing;
const glsl = (n) => Number(n).toFixed(4);

/** AgX, then the same white balance, S-curve and saturation as FilmGrade.jsx, in every material. */
const GRADED_AGX = /* glsl */ `vec3 CustomToneMapping( vec3 color ) {
  vec3 c = pow(clamp(AgXToneMapping(color), 0.0, 1.0), vec3(1.0 / 2.2));
  c = clamp(c * vec3(${whiteBalance.map(glsl).join(', ')}), 0.0, 1.0);
  c = mix(c, c * c * (3.0 - 2.0 * c), ${glsl(contrast)});
  c = clamp(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, ${glsl(saturation)}), 0.0, 1.0);
  return pow(c, vec3(2.2));
}`;
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment
  .replace('vec3 CustomToneMapping( vec3 color ) { return color; }', GRADED_AGX);

/**
 * The Lite picture: one pass straight to the canvas, no full-screen effects. The film
 * look moves into the materials' own tone mapping, so it costs next to nothing.
 */
export function DirectRender() {
  const get = useThree((s) => s.get);
  useLayoutEffect(() => {
    const { gl } = get();
    const previous = gl.toneMapping;
    gl.toneMapping = THREE.CustomToneMapping;
    return () => { gl.toneMapping = previous; };
  }, [get]);
  useFrame(({ gl, scene, camera }) => {
    gl.setRenderTarget(null);
    gl.render(scene, camera);
  }, 1);
  return null;
}
