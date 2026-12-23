import * as THREE from 'three';
import { MOOD_CONFIG } from '@/config/mood.config';

/** Snapshot of a mood's animatable values. */
function snapshot(m) {
  return {
    sunDir: new THREE.Vector3(...m.sunDirection).normalize(),
    sunColor: new THREE.Color(m.sunColor),
    sunK: m.sunK,
    zenith: new THREE.Color(m.sky.zenith),
    horizon: new THREE.Color(m.sky.horizon),
    ground: new THREE.Color(m.sky.ground),
    skySun: new THREE.Color(m.sky.sunColor),
    sunGlow: m.sky.sunGlow,
    exposureK: m.exposureK,
    bakedExposureK: m.bakedExposureK,
    envK: m.envK,
    hemiK: m.hemiK,
    glow: m.glow,
  };
}

export const moodSnapshot = (key) => snapshot(MOOD_CONFIG.moods[key]);

/**
 * Live, frame-updated mood values (written by MoodDirector, read in useFrame by
 * the sun, sky, eye adaptation and practical-light components). `fading` is
 * true while a cross-fade runs (the sun shadow map is refreshed meanwhile).
 */
export const moodState = { ...snapshot(MOOD_CONFIG.moods[MOOD_CONFIG.defaultMood]), fading: false, version: 0 };

/** moodState = lerp(a, b, t). */
export function blendMood(a, b, t) {
  moodState.sunDir.copy(a.sunDir).lerp(b.sunDir, t).normalize();
  moodState.sunColor.copy(a.sunColor).lerp(b.sunColor, t);
  moodState.zenith.copy(a.zenith).lerp(b.zenith, t);
  moodState.horizon.copy(a.horizon).lerp(b.horizon, t);
  moodState.ground.copy(a.ground).lerp(b.ground, t);
  moodState.skySun.copy(a.skySun).lerp(b.skySun, t);
  ['sunK', 'sunGlow', 'exposureK', 'bakedExposureK', 'envK', 'hemiK', 'glow'].forEach((k) => {
    moodState[k] = a[k] + (b[k] - a[k]) * t;
  });
  moodState.version += 1;
}

/** Copy of the current live values (start point of a new fade). */
export function currentMood() {
  return {
    sunDir: moodState.sunDir.clone(),
    sunColor: moodState.sunColor.clone(),
    sunK: moodState.sunK,
    zenith: moodState.zenith.clone(),
    horizon: moodState.horizon.clone(),
    ground: moodState.ground.clone(),
    skySun: moodState.skySun.clone(),
    sunGlow: moodState.sunGlow,
    exposureK: moodState.exposureK,
    bakedExposureK: moodState.bakedExposureK,
    envK: moodState.envK,
    hemiK: moodState.hemiK,
    glow: moodState.glow,
  };
}
