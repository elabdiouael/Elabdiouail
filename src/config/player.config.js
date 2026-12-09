export const PLAYER_CONFIG = {
  spawnPosition: [0, 0.88, 10.6],
  initialYaw: 0,
  initialPitch: -0.03,

  /** `?view=<name>&snap` camera presets used for screenshots / QA. pos = body position. */
  viewPresets: {
    entrance: { pos: [0, 0.86, 10.6], yaw: 0, pitch: -0.03 },
    cv: { pos: [-9.2, 0.86, 3.5], yaw: 1.05, pitch: 0.0 },
    cinema: { pos: [9.4, 0.86, 3.8], yaw: -0.9, pitch: -0.02 },
    lounge: { pos: [1.5, 0.86, -1.8], yaw: 0.08, pitch: 0.0 },
  },

  walkSpeed: 3.6,
  sprintSpeed: 6.4,
  movementAccelLambda: 11.5,
  movementDecelLambda: 14.0,
  jumpVelocity: 4.4,
  groundedThreshold: 0.14,

  capsuleHalfHeight: 0.52,
  capsuleRadius: 0.32,
  eyeHeightOffset: 0.79, // standingBodyY (0.86) + 0.79 = 1.65m architectural eye height
  standingBodyY: 0.86,

  headBobFrequency: 7.8,
  headBobAmplitude: 0.022,
  headBobSwayAmplitude: 0.012,
  lookDampLambda: 26.0,

  mass: 1,
  linearDamping: 0,
  friction: 0,
  restitution: 0,
  gravity: [0, -15, 0],

  mouseSensitivity: 0.0019,
  minPitch: -Math.PI * 0.44,
  maxPitch: Math.PI * 0.44,
};
