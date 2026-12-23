import * as THREE from 'three';

/**
 * Two-layer lightmap + room reflections for the static shell.
 *
 * Each bake group ships two path-traced irradiance maps that are tinted live and
 * summed: layer A = the museum's own fixtures, layer B = daylight (sky + bounced
 * sun) or, in the auditorium, the light of the cinema screen. One texture fetch
 * each replaces every fill light, contact shadow and AO pass on the shell, and a
 * uniform write re-lights a room (time of day, house lights, the film's color).
 *
 * `probe` binds a room's own reflection probe with box projection, so a polished
 * floor mirrors the wall that actually stands there.
 */
export const LIGHT_LAYERS = {
  fixtures: { value: new THREE.Color(1, 1, 1) },
  daylight: { value: new THREE.Color(1, 1, 1) },
  house: { value: new THREE.Color(1, 1, 1) },
  film: { value: new THREE.Color(0, 0, 0) },
};

/** World direction most room light arrives from: keeps normal-map relief alive under flat lightmaps. */
const RELIEF_DIR = new THREE.Vector3(0.35, 0.85, 0.3).normalize();

const VERTEX_HEAD = /* glsl */ `
attribute vec2 uvLm;
varying vec2 vLmUv;
varying vec3 vLmWorld;`;

const VERTEX_BODY = /* glsl */ `
  vLmUv = uvLm;
  vLmWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`;

const FRAGMENT_HEAD = /* glsl */ `
varying vec2 vLmUv;
varying vec3 vLmWorld;
uniform sampler2D uLmA;
uniform sampler2D uLmB;
uniform vec2 uLmScale;
uniform vec3 uLmTintA;
uniform vec3 uLmTintB;
uniform vec3 uLmReliefDir;
uniform float uLmRelief;
uniform float uLmChroma;
uniform float uLmLog;
uniform vec3 uProbeMin;
uniform vec3 uProbeMax;
uniform vec3 uProbePos;
vec3 lmDecode(sampler2D map) {
  return (exp2(texture2D(map, vLmUv).rgb * log2(1.0 + uLmLog)) - 1.0) / uLmLog;
}
vec3 lmBoxProject(vec3 dir) {
  vec3 r = normalize(dir);
  vec3 t = max((uProbeMax - vLmWorld) / r, (uProbeMin - vLmWorld) / r);
  return vLmWorld + r * min(min(t.x, t.y), t.z) - uProbePos;
}`;

const FRAGMENT_BODY = /* glsl */ `
  {
    vec3 lm = lmDecode(uLmA) * uLmScale.x * uLmTintA + lmDecode(uLmB) * uLmScale.y * uLmTintB;
    lm = max(mix(vec3(dot(lm, vec3(0.2126, 0.7152, 0.0722))), lm, uLmChroma), vec3(0.0));
    vec3 reliefDir = normalize((viewMatrix * vec4(uLmReliefDir, 0.0)).xyz);
    lm *= clamp(1.0 + uLmRelief * dot(normal - nonPerturbedNormal, reliefDir), 0.4, 1.6);
    irradiance = lm;
    iblIrradiance = vec3(0.0);
  }
#include <lights_fragment_end>`;

const SAMPLE = 'envMapRotation * reflectVec, roughnessToMip( roughness )';

function inject(shader, uniforms, boxed) {
  Object.assign(shader.uniforms, uniforms);
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>\n${VERTEX_HEAD}`)
    .replace('#include <project_vertex>', `#include <project_vertex>\n${VERTEX_BODY}`);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>\n${FRAGMENT_HEAD}`)
    .replace('#include <lights_fragment_end>', FRAGMENT_BODY);
  if (boxed) {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <envmap_physical_pars_fragment>',
      THREE.ShaderChunk.envmap_physical_pars_fragment.replace(SAMPLE, 'lmBoxProject( reflectVec ), roughnessToMip( roughness )'),
    );
  }
}

/**
 * Patches `mat` to be lit by its two lightmap layers. `probe` = { texture, min, max,
 * position, intensity } | null. Returns an undo function.
 */
export function attachLightmap(mat, { a, b, scale, tintA, tintB, relief = 1, chroma = 1, logRange, probe = null }) {
  const prev = { onBeforeCompile: mat.onBeforeCompile, key: mat.customProgramCacheKey, envMap: mat.envMap, envMapIntensity: mat.envMapIntensity };
  const uniforms = {
    uLmA: { value: a },
    uLmB: { value: b },
    uLmScale: { value: new THREE.Vector2(...scale) },
    uLmTintA: tintA,
    uLmTintB: tintB,
    uLmReliefDir: { value: RELIEF_DIR },
    uLmRelief: { value: relief },
    uLmChroma: { value: chroma },
    uLmLog: { value: logRange },
    uProbeMin: { value: probe?.min ?? new THREE.Vector3() },
    uProbeMax: { value: probe?.max ?? new THREE.Vector3() },
    uProbePos: { value: probe?.position ?? new THREE.Vector3() },
  };
  mat.onBeforeCompile = (shader, renderer) => {
    prev.onBeforeCompile?.call(mat, shader, renderer);
    inject(shader, uniforms, Boolean(probe));
  };
  mat.customProgramCacheKey = () => `${prev.key.call(mat)}|lm${probe ? 'p' : ''}`;
  if (probe) {
    mat.userData.roomProbe = true;
    mat.envMap = probe.texture;
    mat.envMapIntensity = probe.intensity;
  }
  mat.needsUpdate = true;
  return () => {
    mat.onBeforeCompile = prev.onBeforeCompile;
    mat.customProgramCacheKey = prev.key;
    delete mat.userData.roomProbe;
    mat.envMap = prev.envMap;
    mat.envMapIntensity = prev.envMapIntensity;
    mat.needsUpdate = true;
  };
}
