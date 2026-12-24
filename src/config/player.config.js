export const PLAYER_CONFIG = {
  spawnPosition: [0, 0.88, 7.0],
  initialYaw: 0,
  initialPitch: -0.03,
  /** First steps: the eyes open on the floor mosaic and rise to the desk. */
  arrival: { pitch: -0.68, holdSeconds: 0.7, riseSeconds: 2.6 },

  /** `?view=<name>&snap` camera presets used for screenshots / QA. pos = body position. */
  /** Visitor Terminal quick teleports: body position, yaw, pitch, label. */
  teleports: {
    lobby: { label: 'Lobby & Reception', pos: [0, 0.86, 6.6], yaw: 0, pitch: -0.03 },
    career: { label: 'Career & Skills Wing', pos: [-6.2, 0.86, 3.2], yaw: 0.9, pitch: 0 },
    courtyard: { label: 'Courtyard Lounge', pos: [0, 0.86, -2.2], yaw: 0, pitch: -0.02 },
    cinema: { label: 'Project Cinema', pos: [4.95, 0.86, 1.2], yaw: -0.55, pitch: 0.04 },
  },
  viewPresets: {
    entrance: { pos: [0, 0.86, 7.0], yaw: 0, pitch: -0.03 },
    feature: { pos: [0.4, 0.86, 1.6], yaw: Math.PI, pitch: 0.02 },
    doors: { pos: [0.2, 0.86, 6.8], yaw: -1.1, pitch: -0.02 },
    cv: { pos: [-5.4, 0.86, 4.6], yaw: 0.6, pitch: 0.0 },
    nook: { pos: [-7.2, 0.86, 4.6], yaw: 2.2, pitch: -0.08 },
    cinema: { pos: [4.95, 0.86, 1.3], yaw: -0.5, pitch: 0.05 },
    hall: { pos: [8.0, 1.26, 1.7], yaw: 0, pitch: 0.02 },
    stage: { pos: [10.9, 0.86, -5.4], yaw: 2.55, pitch: 0.06 },
    foyer: { pos: [4.75, 0.86, 6.4], yaw: -1.0, pitch: -0.02 },
    foyerBack: { pos: [10.9, 0.86, 6.6], yaw: 0.85, pitch: -0.02 },
    lounge: { pos: [1.1, 0.86, -1.1], yaw: 0.06, pitch: -0.02 },
    courtyard: { pos: [0.3, 0.86, -5.7], yaw: 0, pitch: 0.02 },
    wingA: { pos: [-10.6, 0.86, -5.6], yaw: -2.0, pitch: -0.05 },
    signs: { pos: [0.6, 0.86, 6.6], yaw: 1.15, pitch: 0.14 },
    seatCinema: { pos: [8.0, 0.86, -2.5], yaw: Math.PI, pitch: -0.45 },
    seatLounge: { pos: [-1.0, 0.86, -3.1], yaw: 0.26, pitch: -0.6 },
    horse: { pos: [-7.4, 0.86, 2.9], yaw: -1.15, pitch: -0.03 },
  },

  walkSpeed: 3.6,
  sprintSpeed: 6.4,
  movementAccelLambda: 11.5,
  movementDecelLambda: 14.0,
  jumpVelocity: 4.4,
  groundedThreshold: 0.14,

  capsuleHalfHeight: 0.52,
  capsuleRadius: 0.32,
  eyeHeightOffset: 0.82, // standingBodyY (0.86) + 0.82 = 1.68m standing eye height (see visitor.config)
  standingBodyY: 0.86,

  headBobFrequency: 7.8,
  headBobAmplitude: 0.022,
  headBobSwayAmplitude: 0.012,
  lookDampLambda: 26.0,

  /** m/s² */
  gravity: -15,
  /**
   * Walking into things (src/scene/physics): a surface whose normal points up more than
   * `floorUp` is stood on, anything steeper pushes back. Long frames are split into steps
   * of `maxStep` seconds; time beyond `maxFrame` is skipped.
   */
  collision: { floorUp: 0.6, iterations: 3, maxStep: 1 / 60, maxFrame: 0.15 },

  mouseSensitivity: 0.0019,
  /** Radians per pixel when dragging the view (no pointer lock): the scene follows the hand. */
  dragSensitivity: 0.0034,
  minPitch: -Math.PI * 0.44,
  maxPitch: Math.PI * 0.44,
};
