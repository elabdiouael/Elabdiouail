import { publicUrl } from '@/config/site.config';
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
    pdfUrl: publicUrl('/cv/cv.pdf'),
  },

  tour: {
    positionDampLambda: 3.6,
    targetDampLambda: 4.8,
    /** Viewing distance from each exhibit kind's focus point, along its facing normal. */
    viewDistance: { project: 3.7, timeline: 1.95, cvHeader: 5.0, skills: 2.6, about: 3.0 },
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
    soundToggle: ['KeyM', 'Semicolon'],
    moodToggle: ['KeyL'],
    photoToggle: ['KeyP'],
    mapToggle: ['KeyN'],
    starsToggle: ['KeyO'],
    /** Mouse: turn the view, or point and click. */
    cursorToggle: ['KeyB'],
  },
};
