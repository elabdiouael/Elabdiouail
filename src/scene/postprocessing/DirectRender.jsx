'use client';

import { useEffect, useLayoutEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { bootPreset } from '@/lib/bootPreset';
import { createSmoothCanvas } from './createSmoothCanvas';
import { FILM_LOOK } from './filmLook';

/** AgX, then the film look, inside every material's own tone mapping. */
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment
  .replace('vec3 CustomToneMapping( vec3 color ) { return color; }', /* glsl */ `${FILM_LOOK}
vec3 CustomToneMapping( vec3 color ) {
  return pow(filmLook(pow(clamp(AgXToneMapping(color), 0.0, 1.0), vec3(1.0 / 2.2))), vec3(2.2));
}`);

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
  // Started on Lite, the canvas smooths its own edges; reached from a higher preset, it cannot.
  const gl = useThree((s) => s.gl);
  const smooth = useMemo(() => (bootPreset().composer ? createSmoothCanvas(gl) : null), [gl]);
  useEffect(() => () => smooth?.dispose(), [smooth]);
  useFrame(({ scene, camera }) => {
    if (smooth) {
      smooth.render(scene, camera);
      return;
    }
    gl.setRenderTarget(null);
    gl.render(scene, camera);
  }, 1);
  return null;
}
