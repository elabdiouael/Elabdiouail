import * as THREE from 'three';
import { SCENE_CONFIG } from '@/config/scene.config';
import { FILM_LOOK, GRAIN, VIGNETTE } from '../filmLook';
import { DEPTH_TOOLS } from './depthTools';
import { FINITE_LIGHT } from './finiteLight';
import { FullscreenPass } from './FullscreenPass';

/** Contact shade of the four closest half-size pixels, without letting it cross the edge of an object. */
const CONTACT = /* glsl */ `
uniform sampler2D contact;
uniform sampler2D depthMap;
${DEPTH_TOOLS}
float contactAt(vec2 uv) {
  float here = metersAt(texture(depthMap, uv).r);
  vec2 size = vec2(textureSize(contact, 0));
  vec2 at = uv * size - 0.5, base = floor(at), f = at - base;
  float sum = 0.0, total = 0.0;
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i & 1, i >> 1);
    vec3 s = texture(contact, (base + o + 0.5) / size).rgb;
    vec2 side = mix(1.0 - f, f, o);
    float w = (side.x * side.y + 0.001) / (0.01 * here + abs(unpackMeters(s.gb) - here));
    sum += s.r * w;
    total += w;
  }
  return sum / total;
}`;

const FRAGMENT = /* glsl */ `
#include <tonemapping_pars_fragment>
uniform sampler2D source;
uniform sampler2D bloom;
uniform float bloomLevel;
${FINITE_LIGHT}
vec3 toDisplay(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
${FILM_LOOK}
${VIGNETTE}
${GRAIN}
#ifdef HAS_CONTACT
${CONTACT}
#endif
void main() {
  vec3 c = finiteLight(texture(source, vUv).rgb);
#ifdef HAS_CONTACT
  c *= contactAt(vUv);
#endif
#ifdef HAS_BLOOM
  vec3 halo = texture(bloom, vUv).rgb * bloomLevel;
  c += halo - min(c * halo, 1.0);
#endif
  c = filmLook(toDisplay(AgXToneMapping(c))) * vignette(vUv);
  outColor = vec4(addGrain(c, gl_FragCoord.xy), 1.0);
}`;

/** Light → picture: contact shade, bloom, AgX tone curve, film look, vignette and grain in one go. */
export class DevelopPass extends FullscreenPass {
  constructor({ bloom, contact }) {
    super('develop', FRAGMENT, {
      source: { value: null },
      bloom: { value: bloom?.texture ?? null },
      bloomLevel: { value: SCENE_CONFIG.postprocessing.bloomIntensity },
      contact: { value: contact?.texture ?? null },
      depthMap: { value: null },
      lens: { value: contact?.lens ?? new THREE.Vector4() },
      toneMappingExposure: { value: 1 },
      grain: { value: 0 },
      grainSeed: { value: 0 },
    }, { defines: { ...(bloom && { HAS_BLOOM: '' }), ...(contact && { HAS_CONTACT: '' }) } });
  }
}
