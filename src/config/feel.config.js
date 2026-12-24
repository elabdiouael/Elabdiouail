/**
 * What the 2D voyage does with the hand and the ear: leaning and shaking a phone, spinning a world
 * with a finger, vibration, and the music of the gates.
 */
export const FEEL = {
  /**
   * Leaning the phone. `range` = degrees for the full effect, `recentre` = how fast the way you hold it
   * becomes the new middle (per second), `shift` = how far the eye moves [aside, up], `look` = how far it
   * turns (radians), `aim` = how far over a world the light goes, `panel` = degrees the panels lean.
   */
  tilt: { range: 19, recentre: 0.16, damp: 7, shift: [1.3, 0.8], look: [0.09, 0.08], aim: 0.8, panel: 9 },

  /** Shaking it breaks the world apart: change of force (m/s²) that counts as a jolt, how many within `withinMs`, and the rest after it. */
  shake: { force: 15, jolts: 3, withinMs: 700, restMs: 2200 },
  /** How long a refusal waits before it is told, so that the door is out of the way. */
  noticeMs: 2100,

  /** How long a broken world stays apart. */
  burstMs: 1700,

  /** A finger moved sideways spins the world: radians for a whole screen, and how soon it slows down. */
  spin: { perScreen: 4.2, damp: 1.3 },

  /** Vibration patterns (ms on, off, on…). */
  vibrate: { frame: 9, through: [18, 45, 38], burst: [30, 40, 70, 40, 30], open: [14, 70, 14, 70, 46], tap: 8 },

  /**
   * Each frame you pass plucks a string, so walking plays the tune of that crossing, and walking back
   * plays it backwards. Notes count half steps from `root` (Hz) in the hijaz scale.
   */
  music: {
    root: 146.83, gain: 0.34, seconds: 1.9, send: 0.9, damping: 0.9965, chord: [0, 7, 12, 16], stepGain: 0.35,
    tunes: [
      [0, 1, 4, 5, 7, 5, 4], [7, 8, 7, 5, 4, 1, 0], [0, 4, 5, 7, 8, 10, 12], [12, 10, 8, 7, 5, 4, 5], [4, 5, 7, 8, 7, 5, 7],
      [0, 7, 5, 4, 5, 7, 12], [12, 11, 8, 7, 8, 5, 4], [5, 4, 1, 0, 1, 4, 5], [7, 5, 4, 5, 7, 10, 8], [0, 1, 4, 5, 7, 8, 12],
    ],
  },
};
