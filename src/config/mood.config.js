/**
 * Time-of-day museum atmospheres, toggled with `L` (HUD pill). Every value is a
 * target the MoodDirector cross-fades to over `crossfadeSeconds`. Multipliers
 * (`*K`) scale the base values in lighting.config / atmosphere.config;
 * `bakedExposureK` replaces `exposureK` when the light comes from the lightmaps;
 * `glow` (0..1) switches on the evening practicals (coves, wall-wash, sconces,
 * courtyard uplights).
 */
export const MOOD_CONFIG = {
  order: ['morning', 'golden', 'night'],
  defaultMood: 'golden',
  crossfadeSeconds: 1.2,
  storageKey: 'museum-mood',
  moods: {
    morning: {
      label: 'Morning',
      sunDirection: [0.35, 1.25, 0.55],
      sunColor: '#fff4e6',
      sunK: 0.9,
      sky: { zenith: '#4f86c9', horizon: '#dfe9f1', ground: '#8f8576', sunColor: '#fff3df', sunGlow: 0.35 },
      exposureK: 0.95,
      bakedExposureK: 0.95,
      envK: 1.1,
      hemiK: 1.15,
      glow: 0.0,
    },
    golden: {
      label: 'Golden Hour',
      sunDirection: [-0.42, 1, 0.5],
      sunColor: '#ffd7a3',
      sunK: 1.0,
      sky: { zenith: '#5f86b8', horizon: '#f2d6ae', ground: '#8f7b66', sunColor: '#ffd59a', sunGlow: 0.6 },
      exposureK: 1.0,
      bakedExposureK: 1.0,
      envK: 1.0,
      hemiK: 1.0,
      glow: 0.25,
    },
    night: {
      label: 'Night Museum',
      sunDirection: [-0.6, 0.45, 0.4],
      sunColor: '#8fa6d6',
      sunK: 0.06,
      sky: { zenith: '#0b1426', horizon: '#2b3550', ground: '#1a1a1f', sunColor: '#9fb3e0', sunGlow: 0.05 },
      exposureK: 1.55,
      bakedExposureK: 1.08,
      envK: 0.5,
      hemiK: 0.6,
      glow: 1.0,
    },
  },
  /** How much the evening practicals brighten at glow = 1 (multiplier on their base). */
  glowBoost: { wallWash: 0.35, cove: 1.4, sconce: 0.9, uplight: 1.6 },
};
