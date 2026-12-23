import * as THREE from 'three';
import { ZELLIGE } from '@/config/zellige.config';
import { patchMaterial } from '@/scene/materials/patchMaterial';

const { ripple, gold, roughness, envMapIntensity } = ZELLIGE.floor;

/** Waves run outwards from where they started; each tile rises and tilts as one piece. */
const VERTEX_HEAD = (stops) => /* glsl */ `
attribute vec2 aCenter;
attribute vec2 aStar;
uniform vec4 uWaves[${ripple.slots}];
uniform float uTime;
uniform float uGold[${stops}];
varying float vGold;
varying float vMetal;
float tileRise = 0.0;
vec2 tileSlope = vec2(0.0);
void rideWaves() {
  if (aStar.x < -1.5) return; // the bed and the brass rim stay put
  for (int i = 0; i < ${ripple.slots}; i++) {
    float age = uTime - uWaves[i].z;
    if (uWaves[i].w <= 0.0 || age < 0.0) continue;
    vec2 away = aCenter - uWaves[i].xy;
    float far = length(away);
    float x = (far - age * ${ripple.speed.toFixed(3)}) / ${ripple.width.toFixed(3)};
    float lift = uWaves[i].w * exp(-x * x - age * ${ripple.decay.toFixed(3)});
    tileRise += lift;
    tileSlope += away / max(far, 0.001) * lift * x;
  }
}`;

/**
 * Material of the floor medallion, and what brings it to life:
 * `wave(x, z, height, delay)` and `tick(delta, goldStars)` (indices of the gilded stars).
 */
export function createMedallionMaterial(stops) {
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness, envMapIntensity });
  const uniforms = {
    uTime: { value: 0 },
    uWaves: { value: Array.from({ length: ripple.slots }, () => new THREE.Vector4(0, 0, 0, 0)) },
    uGold: { value: new Array(stops).fill(0) },
    uGoldColor: { value: new THREE.Color(gold.color) },
  };
  patchMaterial(material, 'medallion', (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${VERTEX_HEAD(stops)}`)
      .replace('#include <beginnormal_vertex>', /* glsl */ `#include <beginnormal_vertex>
  rideWaves();
  objectNormal = normalize(objectNormal + vec3(tileSlope.x, 0.0, tileSlope.y) * ${ripple.tilt.toFixed(1)});
  vGold = aStar.x < 0.0 ? 0.0 : uGold[int(aStar.x + 0.5)];
  vMetal = aStar.y;`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n  transformed.y += tileRise;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vGold;\nvarying float vMetal;\nuniform vec3 uGoldColor;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.rgb = mix(diffuseColor.rgb, uGoldColor, vGold);')
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, ${gold.roughness.toFixed(2)}, vGold);`)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n  metalnessFactor = max(vMetal, vGold) * ' + gold.metalness.toFixed(2) + ';');
  });

  let slot = 0;
  return {
    material,
    wave(x, z, height, delay = 0) {
      uniforms.uWaves.value[slot].set(x, z, uniforms.uTime.value + delay, height);
      slot = (slot + 1) % ripple.slots;
    },
    tick(delta, goldStars) {
      uniforms.uTime.value += delta;
      const gilded = uniforms.uGold.value;
      goldStars.forEach((i) => { gilded[i] = Math.min(1, gilded[i] + delta / ripple.goldSeconds); });
    },
  };
}
