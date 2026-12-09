/**
 * Physically-based archviz lighting rig (color temperatures noted per light).
 * Every intensity / color / placement for the lighting modules lives here.
 */
export const LIGHTING_CONFIG = {
  renderer: {
    exposure: 0.98,
  },

  environment: {
    intensity: 0.5,
    backgroundIntensity: 0.85,
    backgroundBlurriness: 0.02,
    /** Rotates the HDRI so its sun roughly lines up with the directional sun. */
    rotationY: 1.9,
  },

  fill: {
    ambientIntensity: 0.08,
    ambientColor: '#fff6ea',
    hemisphereIntensity: 0.42,
    hemisphereSky: '#dfeafb',
    hemisphereGround: '#d9c0a0',
  },

  /** ~5000K late-afternoon sun with a shadow frustum fitted to the villa bounds. */
  sun: {
    color: '#ffe2c4',
    intensity: 3.1,
    direction: [14, 13, 10],
    distance: 40,
    target: [0, 0, 0.5],
    shadowBounds: { min: [-11.6, -0.1, -12.6], max: [11.6, 6.9, 12.6] },
    shadowMargin: 0.4,
    shadowBias: -0.00035,
    shadowNormalBias: 0.028,
  },

  /** ~6200K cool-neutral sky bounce emitted from window openings (RectAreaLight). */
  windowPortals: {
    color: '#eef2ff',
    intensity: 3.2,
    skylightIntensity: 2.4,
    inset: 0.06,
    portals: [
      { key: 'south', pos: [0, 2.485, 12.0], normal: [0, 0, -1], size: [4.5, 2.45], tier: 'balanced' },
      { key: 'west', pos: [-11.0, 1.995, 0], normal: [1, 0, 0], size: [2.08, 3.6], tier: 'balanced' },
      { key: 'east', pos: [11.0, 1.995, 0], normal: [-1, 0, 0], size: [2.08, 3.6], tier: 'balanced' },
      { key: 'salonW', pos: [-5.6, 2.485, 8.9], normal: [1, 0, 0], size: [2.4, 2.45], tier: 'ultra' },
      { key: 'salonE', pos: [5.6, 2.485, 8.9], normal: [-1, 0, 0], size: [2.4, 2.45], tier: 'ultra' },
      { key: 'north', pos: [1.2, 4.425, -12.0], normal: [0, 0, 1], size: [4.7, 2.35], tier: 'ultra' },
      { key: 'stair', pos: [-5.6, 2.925, -8.9], normal: [1, 0, 0], size: [2.3, 5.0], tier: 'ultra' },
    ],
    skylight: { pos: [0, 6.25, 0], size: [6.0, 7.2] },
  },

  /** ~2700K warm practicals. */
  practicals: {
    warmColor: '#ffc887',
    chandelier: { pos: [0.5, 4.7, 0.8], intensity: 2.0, distance: 16, decay: 1.8, color: '#ffd9a3' },
    sedariLamps: { positions: [[-4.8, 1.05, 11.15], [4.8, 1.05, 11.15]], intensity: 1.85, distance: 8.5, decay: 2 },
    soffit: { pos: [2.2, 2.35, -9.4], intensity: 1.1, distance: 9.5, decay: 1.9, color: '#ffddb0' },
    deskLamp: {
      offset: [-0.64, 0.33, -0.18],
      intensity: 2.4,
      angle: 0.75,
      penumbra: 0.85,
      distance: 3.2,
      decay: 2,
      aimOffset: [0.35, -0.6, 0.3],
    },
    recessedSpots: {
      intensity: 9,
      angle: 0.55,
      penumbra: 0.9,
      distance: 5.5,
      decay: 2,
      positions: [[-2.6, 4.27, 7.8], [2.6, 4.27, 7.8], [-2.6, 4.27, 10.8], [2.6, 4.27, 10.8]],
    },
  },

  /** Additive light-shaft cones (Fresnel edge fade + vertical fade). */
  sunbeams: {
    color: '#fff2d4',
    opacity: 0.05,
    fresnelPower: 1.75,
    beams: [
      { pos: [-0.8, 3.1, -0.4], rot: [0.34, 0.12, 0.36], args: [1.5, 2.7, 6.4] },
      { pos: [1.2, 3.1, 0.9], rot: [0.34, 0.12, 0.36], args: [1.3, 2.4, 6.2] },
      { pos: [3.2, 2.1, 8.6], rot: [0.22, 0.0, 0.62], args: [0.85, 1.7, 5.2] },
      { pos: [-0.4, 2.1, 9.8], rot: [-0.52, 0.0, 0.25], args: [1.1, 2.0, 4.8] },
    ],
  },

  /** Floating dust motes drifting lazily inside the sunlit air volumes. */
  dust: {
    color: '#fff4dc',
    size: 0.018,
    opacity: 0.5,
    driftSpeed: 0.06,
    driftAmplitude: 0.35,
    volumes: [
      { center: [0, 3.0, 0], size: [5.5, 5.5, 6.5] },
      { center: [1.0, 1.9, 9.2], size: [7, 3.2, 4] },
    ],
  },
};
