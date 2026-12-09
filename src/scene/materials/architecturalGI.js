import * as THREE from 'three';
import { GI_CONFIG } from '@/config/gi.config';
import { MUSEUM } from '@/config/museum.config';

/**
 * Zero-extra-pass "Architectural GI": an onBeforeCompile injection for the static
 * shell (walls, ceilings, stone floor). Each fragment finds the room it is in
 * (zone rectangles + ceiling height as uniforms) and darkens its indirect light
 * near every OTHER room plane — wall-floor / wall-ceiling crevices and vertical
 * corners — plus a warm floor-bounce tint on the lower wall third. Uniforms are
 * shared by every material so baked mode can switch it off with one write.
 */
const MAX_ZONES = 4;

function buildZoneUniforms() {
  const half = MUSEUM.wallThickness / 2;
  const zones = Object.values(MUSEUM.zones).slice(0, MAX_ZONES);
  const rects = zones.map((z) => new THREE.Vector4(z.x[0] + half, z.x[1] - half, z.z[0] + half, z.z[1] - half));
  const heights = zones.map((z) => z.h);
  while (rects.length < MAX_ZONES) { rects.push(new THREE.Vector4(0, 0, 0, 0)); heights.push(0); }
  return { rects, heights };
}

const p = GI_CONFIG.procedural;
const zones = buildZoneUniforms();
export const ARCH_GI_UNIFORMS = {
  uGIZones: { value: zones.rects },
  uGIHeights: { value: zones.heights },
  uGIReach: { value: new THREE.Vector3(p.floorReach, p.ceilingReach, p.cornerReach) },
  uGIParams: { value: new THREE.Vector4(p.strength, p.directShare, p.bounceStrength, 1) }, // w = enabled
  uGIBounce: { value: new THREE.Color(...p.bounceColor) },
  uGIEps: { value: new THREE.Vector2(...p.planeEpsilon) },
};

/** Baked-lightmap mode turns the procedural approximation off (and back on). */
export function setArchitecturalGIEnabled(on) {
  ARCH_GI_UNIFORMS.uGIParams.value.w = on ? 1 : 0;
}

const FRAGMENT_HEAD = /* glsl */ `
varying vec3 vGIWorld;
varying vec3 vGINormal;
uniform vec4 uGIZones[${MAX_ZONES}];
uniform float uGIHeights[${MAX_ZONES}];
uniform vec3 uGIReach;
uniform vec4 uGIParams;
uniform vec3 uGIBounce;
uniform vec2 uGIEps;
float giPlane(float d, float reach) {
  float own = smoothstep(uGIEps.x, uGIEps.y, d);          // 0 on the plane itself
  float fall = 1.0 - smoothstep(0.0, reach, max(d, 0.0));
  return 1.0 - own * fall * fall;
}`;

const FRAGMENT_BODY = /* glsl */ `
  if (uGIParams.w > 0.5) {
    float occ = 1.0;
    float bounce = 0.0;
    for (int i = 0; i < ${MAX_ZONES}; i++) {
      vec4 r = uGIZones[i];
      float h = uGIHeights[i];
      if (h <= 0.0) continue;
      if (vGIWorld.x < r.x - 0.02 || vGIWorld.x > r.y + 0.02 || vGIWorld.z < r.z - 0.02 || vGIWorld.z > r.w + 0.02) continue;
      if (vGIWorld.y > h + 0.02) continue;
      float dx = min(vGIWorld.x - r.x, r.y - vGIWorld.x);
      float dz = min(vGIWorld.z - r.z, r.w - vGIWorld.z);
      occ = giPlane(vGIWorld.y, uGIReach.x)
          * giPlane(h - vGIWorld.y, uGIReach.y)
          * giPlane(dx, uGIReach.z)
          * giPlane(dz, uGIReach.z);
      float wall = 1.0 - abs(vGINormal.y);
      bounce = wall * (1.0 - smoothstep(0.0, h / 3.0, vGIWorld.y));
      break;
    }
    float k = mix(1.0, occ, uGIParams.x);
    vec3 tint = mix(vec3(1.0), uGIBounce, clamp(bounce * uGIParams.z * 2.0, 0.0, 1.0));
    reflectedLight.indirectDiffuse *= k * tint;
    reflectedLight.indirectSpecular *= k;
    reflectedLight.directDiffuse *= mix(1.0, k, uGIParams.y);
  }`;

/** Patch a MeshStandard/Physical shader in place (call from onBeforeCompile). */
export function injectArchitecturalGI(shader) {
  Object.assign(shader.uniforms, ARCH_GI_UNIFORMS);
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vGIWorld;\nvarying vec3 vGINormal;')
    .replace(
      '#include <project_vertex>',
      `#include <project_vertex>
  vGIWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
  vGINormal = normalize(mat3(modelMatrix) * objectNormal);`
    );
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>\n${FRAGMENT_HEAD}`)
    .replace('#include <aomap_fragment>', `#include <aomap_fragment>\n${FRAGMENT_BODY}`);
}
