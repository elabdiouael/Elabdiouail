/** Sky dome, courtyard dressing, wind and ambient soundscape tunables. */
export const ATMOSPHERE = {
  sky: {
    radius: 220,
    zenith: '#4f86c9',
    horizon: '#d7e6f3',
    ground: '#c9c1b2',
    sunColor: '#fff1d6',
    sunGlow: 0.35,
  },

  wind: {
    strength: 0.06,
    speed: 1.1,
    /** Height (meters) over which sway ramps from 0 at the trunk base to full. */
    rampHeight: 2.6,
  },

  olive: {
    trunkColor: '#5b4b3d',
    trunkHeight: 1.7,
    /** Several scanned foliage masses clustered into one full crown. */
    canopy: [
      { slot: 'shrubA', height: 2.4, offset: [0, 1.35, 0], rotY: 0 },
      { slot: 'shrubB', height: 2.0, offset: [0.7, 1.75, 0.3], rotY: 1.9 },
      { slot: 'shrubA', height: 1.9, offset: [-0.6, 1.7, -0.35], rotY: 3.7 },
      { slot: 'shrubB', height: 1.7, offset: [0.1, 2.3, 0.5], rotY: 5.1 },
    ],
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
