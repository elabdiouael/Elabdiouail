import * as THREE from 'three';
import { CINEMA } from '@/config/cinema.config';
import { patchMaterial } from '@/scene/materials/patchMaterial';
import { LIGHT_LAYERS } from '@/scene/materials/bakedLightChunk';
import { HALL } from './geometry/buildHallShell';

const { screen, spill } = CINEMA;
const SCREEN = {
  uFilmCenter: { value: new THREE.Vector3(screen.x, screen.y, HALL.z[0] + screen.standoff) },
  uFilmArea: { value: screen.w * screen.h },
  uFilmGain: { value: spill.strength },
  uFilmWrap: { value: spill.wrap },
  uHouseColor: { value: new THREE.Color(spill.ambientColor).multiplyScalar(spill.ambient) },
  uFilmTint: LIGHT_LAYERS.film,
  uHouseTint: LIGHT_LAYERS.house,
};

/**
 * Light for the hall's movable things (seats, curtains): the cinema screen as an
 * area emitter facing the audience plus the dim house light, driven by the same
 * live tints as the baked walls, so the whole room pulses with the film together.
 */
export function attachFilmSpill(mat) {
  return patchMaterial(mat, 'spill', (shader) => {
    Object.assign(shader.uniforms, SCREEN);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSpillWorld;')
      .replace(
        '#include <project_vertex>',
        /* glsl */ `#include <project_vertex>
  vec4 spillWorld = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    spillWorld = instanceMatrix * spillWorld;
  #endif
  vSpillWorld = (modelMatrix * spillWorld).xyz;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vSpillWorld;
uniform vec3 uFilmCenter;
uniform float uFilmArea;
uniform float uFilmGain;
uniform float uFilmWrap;
uniform vec3 uHouseColor;
uniform vec3 uFilmTint;
uniform vec3 uHouseTint;`,
      )
      .replace(
        '#include <lights_fragment_begin>',
        /* glsl */ `#include <lights_fragment_begin>
  {
    irradiance = vec3(0.0); // neither sun nor sky fill ever reaches the hall
    reflectedLight.directDiffuse = vec3(0.0);
    reflectedLight.directSpecular = vec3(0.0);
    vec3 toFilm = uFilmCenter - vSpillWorld;
    float d2 = dot(toFilm, toFilm);
    vec3 dir = toFilm / sqrt(d2);
    vec3 dirView = normalize((viewMatrix * vec4(dir, 0.0)).xyz);
    float facing = max(-dir.z, 0.0);
    float lit = clamp((dot(geometryNormal, dirView) + uFilmWrap) / (1.0 + uFilmWrap), 0.0, 1.0);
    vec3 film = uFilmTint * uFilmGain * facing * uFilmArea / (d2 + uFilmArea * 0.32);
    float up = dot(geometryNormal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
    vec3 ambient = uHouseColor * uHouseTint * (0.65 + 0.35 * up) * PI + film * 0.12;
    reflectedLight.directDiffuse += (film * lit + ambient) * BRDF_Lambert(material.diffuseColor);
    float rim = pow(1.0 - max(dot(geometryNormal, geometryViewDir), 0.0), 3.0);
    reflectedLight.directSpecular += film * lit * rim * 0.05;
  }`,
      );
  });
}
