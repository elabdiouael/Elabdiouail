/** Sky dome, courtyard dressing, wind and ambient soundscape tunables. */
export const ATMOSPHERE = {
  /** Warm late-afternoon gradient sky. */
  sky: {
    radius: 220,
    zenith: '#5f86b8',
    horizon: '#f2d6ae',
    ground: '#8f7b66',
    sunColor: '#ffd59a',
    sunGlow: 0.6,
  },

  wind: {
    strength: 0.06,
    speed: 1.1,
    /** Height (meters) over which sway ramps from 0 at the trunk base to full. */
    rampHeight: 2.6,
  },

  /** Zen courtyard dressing (layout lives in museum.config.js `courtyard`). */
  courtyard: {
    gravel: { base: '#3b3835', speck: ['#58534d', '#26231f', '#6b655d'], rakePitch: 0.09, tile: 2.4, textureSize: 512, roughness: 0.95, bumpScale: 1.6 },
    water: { color: '#0e1417', roughness: 0.04, envMapIntensity: 1.1, fresnel: [0.35, 1.9], slab: [0.9, 0.12, 0.55], slabColor: '#d9ccb4', rippleTile: 2.8, rippleSpeed: [0.012, 0.007], normalScale: 0.12, coping: 0.12 },
    stoneColor: '#cdbb9b',
    copingColor: '#34302c',
    crownColors: ['#2f4a26', '#3b5a2c', '#263d20'],
    fenceJitter: 0.12,
    wallColor: '#d9c4a5',
    cedarColor: '#8a5634',
    bamboo: { heights: [3.0, 4.3], radius: 0.022, culmColor: '#7b8a4a', leafColor: '#5d7a35', cardsPerCulm: 4, cardSize: [0.9, 1.1], textureSize: 256 },
    fern: { fronds: 9, length: 0.75, width: 0.32, color: '#4f6d2e' },
    uplight: { color: '#ffc27a', width: 1.6, height: 3.2, opacity: 0.32, lensRadius: 0.06, lensIntensity: 3 },
  },

  sound: {
    masterGain: 0.18,
    noiseGain: 0.5,
    noiseCutoff: 520,
    padGain: 0.08,
    /** Soft major-seventh drone (Hz) breathing slowly. */
    padFrequencies: [110, 138.59, 164.81, 207.65],
    breathSeconds: 9,
    fadeSeconds: 1.6,
  },
};
