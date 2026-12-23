/**
 * Zelli, the museum's robot companion: body, movement, colors, dialog camera
 * and the limits of its two server routes. Lengths in meters, angles in radians.
 */
export const ROBOT = {
  /** Focus id used by the center-screen raycast, next to the exhibit ids. */
  id: 'robot',
  keys: { talk: ['KeyR'] },
  /** Render layer: the main camera sees it, the room reflection probes do not. */
  layer: 1,
  scale: 1.12,

  hover: { height: 0.42, bob: 0.018, bobSpeed: 1.7, talkLift: 0.16, liftLambda: 4, overFurniture: 0.12 },

  follow: {
    /** Body radius kept clear of walls and furniture. */
    clearance: 0.3,
    /** Places to stand, in order of preference: [angle right of the gaze, distance]. */
    spots: [[-0.42, 2.5], [0.42, 2.5], [-0.5, 1.9], [0.5, 1.9], [-0.7, 1.45], [0.7, 1.45], [1.45, 1.4], [-1.45, 1.4], [2.3, 1.3], [-2.3, 1.3], [3.14, 1.4]],
    /** Same, while talking: straight in front of the visitor. */
    talkSpots: [[0, 1.55], [0.4, 1.55], [-0.4, 1.55], [0, 1.2], [0.8, 1.4], [-0.8, 1.4], [1.3, 1.3], [-1.3, 1.3]],
    /** The robot stays put until the visitor has moved this far from its last spot... */
    leash: 0.7,
    /** ...or has looked away from it for this many seconds. */
    lostSeconds: 2.6,
    lostAngle: 1.05,
    personalSpace: 0.8,
    maxSpeed: 7.2,
    gain: 2.8,
    accelLambda: 5.5,
    turnLambda: 6,
    /** Above this speed it looks where it flies instead of at the visitor. */
    travelSpeed: 1.6,
    trailStep: 0.35,
    trailLength: 80,
    /** Longest simulation step; slow frames are split so it keeps up at any frame rate. */
    maxStep: 0.04,
    maxFrame: 0.35,
    /** Farther than this (teleports) it blinks out and reappears beside the visitor. */
    blinkDistance: 7.5,
    blinkSeconds: 0.28,
  },

  lean: { perSpeed: 0.055, max: 0.3, bank: 0.12, lambda: 6 },
  head: { yawMax: 0.95, pitchMax: 0.55, lambda: 7, glanceEvery: [4, 9], glanceSeconds: 1.1, glanceYaw: 0.6 },
  blink: { every: [2.2, 5.5], seconds: 0.14 },
  tassel: { stiffness: 46, damping: 4.2, drive: 0.5, max: 0.9 },

  /** Hand positions (right hand; the left mirrors x) and how fast hands reach them. */
  hands: {
    lambda: 9,
    rest: [0.29, 0.2, 0.05],
    raised: [0.36, 0.62, 0.08],
    chin: [0.1, 0.5, 0.25],
    open: [0.33, 0.3, 0.17],
    offer: [0.135, 0.34, 0.36],
    throwing: [0.2, 0.72, 0.3],
    sway: 0.018,
    waveAngle: 0.45,
    waveSpeed: 9,
  },

  paper: { size: [0.21, 0.297], position: [0, 0.4, 0.37], tilt: -0.35, canvas: [420, 594], flightSeconds: 1.9, flightRise: 1.5, flightReach: 3.2 },

  body: {
    head: { y: 0.71, radius: 0.185, scale: [1.12, 0.94, 1] },
    visor: { phi: 1.95, theta: 1.02, center: 1.62, proud: 1.018 },
    fez: { top: 0.08, bottom: 0.106, height: 0.108, y: 0.196, tilt: 0.13, tasselTurn: -0.75, tasselLean: 0.27 },
    /** Lathe profile [radius, y] of the ceramic body. */
    profile: [[0.0, 0.0], [0.1, 0.006], [0.168, 0.06], [0.2, 0.15], [0.205, 0.235], [0.186, 0.33], [0.142, 0.41], [0.088, 0.455], [0.07, 0.48]],
    collar: { radius: 0.09, tube: 0.011, y: 0.458 },
    band: { y: [0.165, 0.25], proud: 0.004, canvas: [1536, 128], tiles: 12 },
    star: { radius: 0.036, y: 0.335, z: 0.183, depth: 0.008, tilt: -0.3 },
  },

  colors: {
    ceramic: '#f1ebdf',
    brass: '#c79a58',
    felt: '#6e101c',
    tassel: '#b98a45',
    visor: '#06080c',
    /** Eyes and accents: calm emerald, never neon. */
    eyes: '#8cf0c6',
    glow: '#0f9d74',
    zellige: ['#1e3a8a', '#047857', '#c79a58', '#f1ebdf'],
    paper: '#faf5e8',
    ink: '#1e3a8a',
  },
  light: {
    /** Soft key light that travels with the robot; only its own materials see it. */
    offset: [0.7, 1.5, 1.1],
    color: '#fff1dc',
    intensity: 2.6,
    /** Share of it kept in the dark cinema rooms. */
    zones: { wingB: 0.5, auditorium: 0.3 },
    lambda: 2.5,
    eyes: 1.6,
    glow: 1,
  },
  shadow: { radius: 0.34, opacity: 0.5, glowOpacity: 0.28, y: 0.016, textureSize: 128 },

  /** Dialog framing: the robot sits beside the panel (wide) or above it (phone). */
  gaze: { lambda: 3.4, wideFrom: 860, panelYaw: 0.27, sheetPitch: -0.14, headAim: 0.92 },

  bubble: { seconds: 6.5, greetDelay: 1800, waveSeconds: 3.4, margin: 16 },
  talk: { perCharacterMs: 32, maxMs: 7000, minThinkMs: 550 },
  sound: { gain: 0.05, notes: [523.25, 659.25, 783.99, 1046.5], noteSeconds: 0.085 },

  api: {
    ask: '/api/robot',
    send: '/api/contact',
    timeoutMs: 28000,
    /** Conversation sent with each question. */
    maxTurns: 12,
    maxQuestion: 600,
  },
  letter: { nameMax: 80, emailMax: 160, messageMax: 3000 },
};
