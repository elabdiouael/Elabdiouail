import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { VOYAGE } from '@/config/voyage.config';
import { worldFragment, worldVertex } from '@/portfolio2d/components/voyage/worldShader';

/** How far the drawn square reaches beyond the planet, in radii: room for its air. */
const REACH = 1.36;

/** The material of one planet (see VOYAGE.worlds): already lit colours over the sky, premultiplied. */
export function useWorldMaterial(body, sun) {
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: worldVertex, fragmentShader: worldFragment(body.surface),
    transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: {
      uCenter: { value: new THREE.Vector3() }, uRadius: { value: 1 }, uReach: { value: REACH }, uTurn: { value: new THREE.Matrix3() },
      uSun: { value: new THREE.Vector3(...sun).normalize() }, uColors: { value: body.colors.map((c) => new THREE.Color(c)) }, uCells: { value: body.cells ?? 1 },
      uAir: { value: new THREE.Color(body.air[0]) }, uAirAmount: { value: body.air[1] }, uTime: { value: 0 }, uFade: { value: 0 }, uChaos: { value: 0 },
      uTouch: { value: new THREE.Vector4() }, uTouchRadius: { value: VOYAGE.touch.radius }, uWave: { value: new THREE.Vector4(0, 0, 1, 0) },
      uGaze: { value: new THREE.Vector3(0, 0, 1) }, uTint: { value: new THREE.Color() }, uTintAmount: { value: 0 },
    },
  }), [body, sun]);
  useEffect(() => () => material.dispose(), [material]);
  return material;
}
