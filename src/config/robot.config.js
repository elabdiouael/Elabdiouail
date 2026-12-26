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
    /** A longer step than this (m) is a teleport: the footsteps before it lead nowhere. */
    jump: 2.5,
    trailLength: 80,
    /** Longest simulation step; slow frames are split so it keeps up at any frame rate. */
    maxStep: 0.04,
    maxFrame: 0.35,
    /** Farther than this (teleports) it blinks out and reappears beside the visitor. */
    blinkDistance: 7.5,
    blinkSeconds: 0.28,
  },

  /** Leading the visitor somewhere: the walk is planned on a grid, then pulled straight. */
  guide: {
    keys: { hand: ['KeyH'], jump: ['KeyJ'], next: ['KeyG'], stop: ['KeyX'] },
    /** Room kept on both sides of the way, and the size of a grid cell. */
    clearance: 0.46,
    cell: 0.2,
    /** It flies this far ahead of you, never faster than `speed` (m/s), and waits there. */
    ahead: 2.6,
    speed: 4.6,
    /** You are there within this distance of the end of the way. */
    arrive: 1.1,
    /** Where it stands when you are there: shares of the way to the exhibit, best first; this far off your line of sight (rad), within `side` meters. */
    stand: { shares: [0.66, 0.5, 0.3, 0], angle: 0.68, side: [0.95, 1.25] },
    /** When it sets off, the visitor's eyes follow it for this long (s), unless they look around themselves. */
    glanceSeconds: 2.2,
    /** First call after this many seconds without progress, then one every `nudgeEvery`. */
    nudgeAfter: 3.5,
    nudgeEvery: 9,
    /** Off the way by this much for `strayFor` seconds: it comes to fetch you and plans again. */
    stray: 2.2,
    strayFor: 1.2,
    /** While leading it may be this far away without blinking back to you. */
    blinkDistance: 14,
    /** Walking hand in hand: speed, point aimed at ahead, how gently the head turns, seconds before giving up. */
    hand: { speed: 2.5, aim: 1.1, slowFrom: 1.6, turnLambda: 1.9, faceLambda: 2.4, lookFreeSeconds: 1.6, stuckSeconds: 3 },
    /** Pause before it obeys "take me to..." from the conversation, so the answer can be read (ms). */
    obeyMs: 2300,
    /** Stars on the floor: one every `every` meters, `reach` meters ahead of you. */
    trail: { every: 0.62, reach: 7.5, max: 14, size: 0.1, lift: 0.014, growSeconds: 0.45, colors: ['#c79a58', '#047857'], pulse: 0.16 },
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
    /** "Come!": the hand reaches out and draws you nearer. */
    beckon: [0.27, 0.52, 0.32],
    beckonSpeed: 6.5,
    /** Showing something: the hand on its side reaches out. */
    show: [0.42, 0.5, 0.16],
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
    /** The fez once all eight lost stars are found. */
    feltGold: '#d59a2b',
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

  /** Dialog framing: the robot sits beside the panel (wide), above it (phone), or above the welcome bar. */
  gaze: { lambda: 3.4, panelYaw: 0.27, sheetPitch: -0.14, headAim: 0.92, welcomePitch: -0.17 },
  /** After the doors open, this long before it introduces itself (ms); speed of its words on screen. */
  welcome: { delayMs: 1500, wordMs: 70 },

  /** What it says while walking: at least `seconds` on screen, more for a long line. */
  bubble: {
    seconds: 6.5, wordSeconds: 0.36, greetDelay: 1800, waveSeconds: 3.4, margin: 16,
    /** On a phone the box stays under the round buttons at the top (px). */
    touchTop: 72,
    /** Meters from the middle of the head: up to the tip of the fez, and out to the ears. */
    at: { fez: 0.3, face: 0.24 },
    /** Stars from the fez up to the box (px, the nearest to the box first); `inset` = distance kept from its corners. */
    tail: { stars: [17, 12, 8], inset: 38 },
    /** Zellige border: size of a star (px; also the padding in RobotBubble.module.css), time between two stars, their colours in turn. */
    frame: { cell: 20, layMs: 14, glazes: ['#fbf8f1', '#8fd0b4', '#fbf8f1', '#a9c1f2'] },
  },
  talk: { perCharacterMs: 32, maxMs: 7000, minThinkMs: 550 },
  /** Spoken aloud while the sound is on, by Zelli's own speech machine (lib/robot/speech). */
  voice: {
    gain: 0.34, reverb: 0.16, sampleRate: 22050,
    /** The mouth is moved every `frameMs`; it needs `glideMs` to get from one sound to the next. */
    frameMs: 5, glideMs: 22,
    /** Above 1 = a smaller head; `pace` above 1 = slower speech; `bright` 0..1. */
    throat: 1.1, pace: 1.04, bright: 0.72,
    /** Every syllable takes one of these tones (Hz), the end of a sentence drops by `endFall`. */
    notes: [147, 165, 147, 175, 196, 165], endFall: 0.75,
    /** The metal body: a very short echo, and a ring modulator. */
    metal: { ms: 6.4, echo: 0.42 }, ring: { hz: 58, mix: 0.3 },
    /** Longer answers are read up to the sentence that passes this many characters. */
    maxCharacters: 260, gapSeconds: 0.12,
  },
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
