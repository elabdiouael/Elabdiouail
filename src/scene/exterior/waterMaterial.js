import * as THREE from 'three';

/**
 * Reflecting-pool water: a MeshStandardMaterial with two crossed ripple layers
 * (one scrolling normal map sampled twice at different scales / directions)
 * and a Fresnel boost on the env-map reflection, so the pool is a dark mirror
 * at grazing angles and looks into its dark basin when seen from above.
 * Call `tick(dt)` every frame.
 */
export function createWaterMaterial({ color, roughness, envMapIntensity, normalMap, normalScale, rippleSpeed, fresnel }) {
  const uniforms = {
    uRipple2: { value: new THREE.Vector2() },
    uFresnel: { value: new THREE.Vector2(fresnel[0], fresnel[1]) },
  };
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0.1,
    envMapIntensity,
    normalMap,
    normalScale: new THREE.Vector2(normalScale, normalScale),
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec2 uRipple2;\nuniform vec2 uFresnel;')
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
#ifdef USE_NORMALMAP_TANGENTSPACE
  {
    vec3 n2 = texture2D( normalMap, vNormalMapUv * 1.73 + uRipple2 ).xyz * 2.0 - 1.0;
    n2.xy *= normalScale;
    normal = normalize( normal + tbn * n2 * 0.8 );
  }
#endif`,
      )
      .replace(
        '#include <lights_fragment_maps>',
        `#include <lights_fragment_maps>
  {
    float fres = pow( 1.0 - saturate( dot( normal, geometryViewDir ) ), 5.0 );
    radiance *= mix( uFresnel.x, uFresnel.y, fres );
  }`,
      );
  };
  material.customProgramCacheKey = () => 'museum-water-v1';
  const tick = (dt) => {
    if (normalMap) {
      normalMap.offset.x += rippleSpeed[0] * dt;
      normalMap.offset.y += rippleSpeed[1] * dt;
    }
    uniforms.uRipple2.value.x -= rippleSpeed[1] * 0.8 * dt;
    uniforms.uRipple2.value.y += rippleSpeed[0] * 0.6 * dt;
  };
  return { material, tick };
}
