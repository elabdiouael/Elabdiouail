/**
 * Spatial audio engine (Web Audio, all procedural). Gains are linear,
 * frequencies in Hz, times in seconds. Silent until sound is switched on (M).
 */
export const AUDIO_CONFIG = {
  /** Gallery room tone: procedural impulse response, send level per room. */
  reverb: { seconds: 1.9, decay: 3.2, wet: { atrium: 0.32, wingA: 0.26, lounge: 0.2, wingB: 0.1, auditorium: 0.05 }, lambda: 2 },

  footsteps: {
    gain: 0.5,
    sprintBoost: 1.25,
    /** Rectangles (x0, x1, z0, z1) of wood decking; none indoors today. */
    woodAreas: [],
    surfaces: {
      limestone_tile: { heel: 130, click: 2600, clickQ: 1.4, body: 0.55, clickGain: 0.6, decay: 0.07, send: 1 },
      cinema_rug: { heel: 90, click: 520, clickQ: 0.7, body: 0.35, clickGain: 0.25, decay: 0.11, send: 0.15 },
      rug: { heel: 100, click: 700, clickQ: 0.7, body: 0.4, clickGain: 0.3, decay: 0.1, send: 0.3 },
      wood_deck: { heel: 170, click: 950, clickQ: 3, body: 0.7, clickGain: 0.45, decay: 0.12, send: 0.7 },
    },
  },

  foley: {
    creak: { gain: 0.22, seconds: 0.45, grains: 7, band: [380, 1400] },
    click: { gain: 0.14, freq: 3200, seconds: 0.03 },
  },

  /** Room ambience layers, faded by the room the visitor is in. */
  ambience: {
    lambda: 1.5,
    cinemaHum: { gain: 0.05, freqs: [55, 110.4, 164.6], zones: ['auditorium'] },
    courtyard: {
      position: [0, 1.6, -7.6],
      windGain: 0.16,
      windCutoff: 650,
      /** The fountain: bright noise that bubbles. */
      water: { gain: 0.05, band: [900, 5200], bubbles: 7.3 },
      birdGain: 0.05,
      birdEvery: [2.5, 7],
      zones: { lounge: 1, atrium: 0.35 },
      seatedBoost: 1.8,
      refDistance: 2.5,
    },
    cinemaSeatFocus: 1.6,
  },
};
