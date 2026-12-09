export const INTERACTION_CONFIG = {
  focusDistance: 6.5,
  raycastIntervalMs: 100,

  frameEmissiveIdle: 0.0,
  frameEmissiveFocused: 0.62,
  emissiveLerpSpeed: 7.5,
  spotlightLerpSpeed: 6.5,

  /** Smart proximity playback for wall screens (protects FPS / decoder budget). */
  video: {
    playDistance: 11,
    /** Camera forward · direction-to-screen must exceed this to count as "facing". */
    facingDot: 0.1,
    checkIntervalMs: 250,
    /** Paths probed once with HEAD; a missing file keeps the animated canvas preview. */
    probeTimeoutMs: 4000,
  },

  cv: {
    pdfUrl: '/cv/cv.pdf',
  },

  tour: {
    positionDampLambda: 3.6,
    targetDampLambda: 4.8,
    /** Viewing distance from each exhibit kind's focus point, along its facing normal. */
    viewDistance: { project: 3.8, timeline: 2.6, cvHeader: 6.2, skills: 2.9, about: 3.4 },
    cameraHeight: 1.65,
  },

  keys: {
    forward: ['KeyW', 'ArrowUp'],
    backward: ['KeyS', 'ArrowDown'],
    left: ['KeyA', 'ArrowLeft'],
    right: ['KeyD', 'ArrowRight'],
    sprint: ['ShiftLeft', 'ShiftRight'],
    jump: ['Space'],
    interact: ['KeyE'],
    tourToggle: ['KeyT'],
    pause: ['Escape'],
    tourPrev: ['ArrowLeft'],
    tourNext: ['ArrowRight'],
    perfToggle: ['KeyF'],
    soundToggle: ['KeyM'],
  },
};
