/**
 * Embodied visitor: eye heights, stance, lens, head motion, seating
 * choreography and the cinema seat mood. Meters / seconds / radians.
 */
const DEG = Math.PI / 180;

export const VISITOR_CONFIG = {
  /** Eye heights above the floor. */
  eye: { stand: 1.68, crouch: 1.22, seat: 1.12, lambda: 9 },
  crouchSpeedScale: 0.45,

  /** Architectural lens; sprint widens it gently. */
  lens: { fov: 52, sprintFovBoost: 3.5, lambda: 5 },

  /** Lissajous figure-8 head-bob driven by horizontal speed. */
  bob: {
    stepFrequency: 7.6, // rad/s at walk speed (two steps per cycle)
    vertical: 0.024,
    lateral: 0.014,
    strafeRoll: 0.8 * DEG,
    stepRoll: 0.25 * DEG,
    rollLambda: 8,
    landingDip: 0.06,
    landingStiffness: 90,
    landingDamping: 13,
    breathing: { amplitude: 0.0045, period: 4.4 },
  },

  /** Seat interaction: gaze ray, choreography, seated head limits. */
  seat: {
    maxDistance: 2.8,
    gazeRadius: 0.75,
    gazeIntervalMs: 120,
    sitSeconds: 0.85,
    standSeconds: 0.7,
    settleDip: 0.035,
    yawLimit: 75 * DEG,
    pitchMin: -25 * DEG,
    pitchMax: 40 * DEG,
    /** Seat point relative to the furniture origin, along its facing. */
    forwardOffset: { sofa: 0.08, armChair: 0.05, loungeChair: 0.1, modularSofa: 0.12 },
    exitDistance: 0.95,
    /** Cinema seats cycle only the screens within reach of a head turn. */
    maxProjectDistance: 9,
    /** Which furniture slots are seats, and which room gives a context. */
    slots: ['sofa', 'armChair', 'loungeChair'],
    zoneContext: { wingB: 'cinema', lounge: 'courtyard' },
    breathing: { amplitude: 0.0035, period: 4.8 },
  },

  /** Seated in the cinema: perimeter wall-wash dims, screens dominate. */
  cinemaMood: { dim: 0.35, lambda: 2.2, lookLambda: 4 },

  /** Optional rigged avatar (V). Leave modelPath null to keep first person only. */
  avatar: {
    modelPath: null,
    height: 1.78,
    clips: { idle: 'idle', walk: 'walk', sitDown: 'sit_down', sitIdle: 'sit_idle', standUp: 'stand_up' },
  },

  keys: {
    crouch: ['KeyC'],
    avatar: ['KeyV'],
    standUp: ['Space'],
    cinemaPrev: ['ArrowLeft'],
    cinemaNext: ['ArrowRight'],
    cinemaWatch: ['Enter'],
  },
};
