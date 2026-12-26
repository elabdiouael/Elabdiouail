import * as THREE from 'three';
import { CAREER_WALL } from '@/config/career.config';
import { CAREER_FACE, CAREER_NICHES, CAREER_PITCH } from '@/data/careerNiches';
import { patchMaterial } from './patchMaterial';

/**
 * The LED line of the niche a pixel stands in, evaluated in the objects' own shader: whatever the
 * number of niches, each pixel is lit by the nearest point of one line. No real light is mounted.
 */
export function attachNicheLight(material) {
  const { led, light, niche } = CAREER_WALL;
  const uniforms = {
    /** x, y of the lines, z of one of them, distance between two. */
    uNicheLine: { value: new THREE.Vector4(CAREER_FACE - led.inset, niche.y[1], CAREER_NICHES[0]?.z ?? 0, CAREER_PITCH) },
    uNicheHalf: { value: niche.width / 2 - led.margin },
    uNicheReach: { value: light.reach * light.reach },
    uNicheColor: { value: new THREE.Color(light.color).multiplyScalar(light.intensity) },
  };
  return patchMaterial(material, 'niche', (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vNicheWorld;')
      .replace('#include <project_vertex>', '#include <project_vertex>\n  vNicheWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vNicheWorld;\nuniform vec4 uNicheLine;\nuniform float uNicheHalf;\nuniform float uNicheReach;\nuniform vec3 uNicheColor;')
      .replace('#include <lights_fragment_begin>', /* glsl */ `#include <lights_fragment_begin>
  {
    float middle = uNicheLine.z + floor((vNicheWorld.z - uNicheLine.z) / uNicheLine.w + 0.5) * uNicheLine.w;
    vec3 lamp = vec3(uNicheLine.xy, clamp(vNicheWorld.z, middle - uNicheHalf, middle + uNicheHalf));
    vec3 toLamp = lamp - vNicheWorld;
    IncidentLight nicheLight;
    nicheLight.direction = normalize((viewMatrix * vec4(toLamp + vec3(1e-4), 0.0)).xyz);
    nicheLight.color = uNicheColor / (dot(toLamp, toLamp) + uNicheReach);
    nicheLight.visible = true;
    RE_Direct(nicheLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  }`);
  });
}
