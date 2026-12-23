'use client';

import { useEffect, useMemo } from 'react';
import { Effect } from 'postprocessing';
import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';

const FRAGMENT = /* glsl */ `
uniform float contrast;
uniform float saturation;
uniform vec3 whiteBalance;
void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  vec3 c = clamp(inputColor.rgb * whiteBalance, 0.0, 1.0);
  c = mix(c, c * c * (3.0 - 2.0 * c), contrast);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  outputColor = vec4(clamp(mix(vec3(l), c, saturation), 0.0, 1.0), inputColor.a);
}`;

/**
 * Display-space film grade: white balance, a soft S-curve and saturation. The curve
 * maps 0..1 onto 0..1, so shadows never go negative (which turned dark saturated
 * pixels solid black with a linear contrast).
 */
export function FilmGrade() {
  const { contrast, saturation, whiteBalance } = SCENE_CONFIG.postprocessing;
  const effect = useMemo(() => {
    const fx = new Effect('FilmGrade', FRAGMENT, {
      uniforms: new Map([
        ['contrast', new THREE.Uniform(contrast)],
        ['saturation', new THREE.Uniform(saturation)],
        ['whiteBalance', new THREE.Uniform(new THREE.Vector3(...whiteBalance))],
      ]),
    });
    fx.inputColorSpace = THREE.SRGBColorSpace;
    fx.outputColorSpace = THREE.SRGBColorSpace;
    return fx;
  }, [contrast, saturation, whiteBalance]);
  useEffect(() => () => effect.dispose(), [effect]);
  return <primitive object={effect} dispose={null} />;
}
