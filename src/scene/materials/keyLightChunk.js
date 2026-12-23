import * as THREE from 'three';
import { patchMaterial } from './patchMaterial';

/**
 * One gallery spotlight evaluated only by the object it is aimed at (a sculpture
 * under its track head): full diffuse + GGX highlight, at zero cost for every
 * other material in the museum. `position` is in world space.
 */
export function attachKeyLight(mat, { position, color, intensity }) {
  const uniforms = {
    uKeyPosition: { value: new THREE.Vector3(...position) },
    uKeyColor: { value: new THREE.Color(color).multiplyScalar(intensity) },
  };
  return patchMaterial(mat, 'key', (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uKeyPosition;\nuniform vec3 uKeyColor;')
      .replace(
        '#include <lights_fragment_begin>',
        /* glsl */ `#include <lights_fragment_begin>
  {
    vec3 toKey = (viewMatrix * vec4(uKeyPosition, 1.0)).xyz - geometryPosition;
    IncidentLight keyLight;
    keyLight.direction = normalize(toKey);
    keyLight.color = uKeyColor / max(dot(toKey, toKey), 0.25);
    keyLight.visible = true;
    RE_Direct(keyLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  }`,
      );
  });
}
