/**
 * Museum lighting rig (color temperatures noted per light). Every intensity,
 * color and placement used by src/scene/lighting & atmosphere lives here.
 */
/**
 * Late-afternoon sun from the south-west (+Z): it rakes through the atrium
 * skylight and lights the courtyard wall seen through the north glazing, while
 * the galleries keep soft, glare-free north light, as real museums do.
 */
const SUN_DIRECTION = [-0.42, 1, 0.5];

export const LIGHTING_CONFIG = {
  renderer: {
    /** AgX is applied once, in the post-processing ToneMapping effect. */
    exposure: 1.05,
  },

  /** HDRI is used for IBL only; the visible sky is the procedural SkyDome. */
  environment: {
    intensity: 0.58,
    rotationY: 2.4,
  },

  fill: {
    hemisphereIntensity: 0.32,
    hemisphereSky: '#e4ecf7',
    hemisphereGround: '#cbb89c',
  },

  /** ~5000K golden sun: the ONLY shadow caster (static, baked once). */
  sun: {
    color: '#ffe3c2',
    intensity: 3.6,
    direction: SUN_DIRECTION,
    distance: 45,
    target: [0, 0, 0],
    shadowBounds: { min: [-18.4, -0.1, -12.6], max: [18.4, 8.2, 12.6] },
    shadowMargin: 0.4,
    shadowBias: -0.00035,
    shadowNormalBias: 0.03,
  },

  /** ~6200K soft sky bounce from the skylight and the glazing (RectAreaLight, no shadows). */
  portals: {
    color: '#eef3ff',
    panels: [
      { key: 'skylight', pos: [0, 7.15, 6], normal: [0, -1, 0], size: [6, 6], intensity: 3.2, tier: 'performance' },
      { key: 'glazing', pos: [0, 2.4, -11.8], normal: [0, 0, 1], size: [12, 4.6], intensity: 2.4, tier: 'high' },
      { key: 'entrance', pos: [0, 1.7, 11.8], normal: [0, 0, -1], size: [4.4, 3.4], intensity: 1.6, tier: 'ultra' },
    ],
  },

  /** ~3000K museum track spotlights (no shadows). */
  track: {
    color: '#ffd6aa',
    intensity: 30,
    angle: 0.34,
    penumbra: 0.75,
    distance: 10,
    decay: 2,
    /** Fixture offset from the lit wall and height under the ceiling. */
    standoff: 1.9,
    dropFromCeiling: 0.45,
    fixtureRadius: 0.055,
    fixtureLength: 0.2,
    railWidth: 0.035,
    railHeight: 0.035,
    fixtureColor: '#16171a',
    lensColor: '#ffe2bd',
    lensEmissive: 2.6,
  },

  /** Additive light shafts streaming down from the atrium skylight along the sun. */
  sunbeams: {
    color: '#fff0cf',
    opacity: 0.045,
    fresnelPower: 1.6,
    direction: SUN_DIRECTION,
    beams: [
      { top: [-1.4, 7.3, 4.4], length: 8.2, radiusTop: 1.1, radiusBottom: 1.6 },
      { top: [1.2, 7.3, 7.6], length: 8.4, radiusTop: 1.0, radiusBottom: 1.5 },
    ],
  },

  /** ~120 golden dust motes drifting in the skylight air volume. */
  dust: {
    color: '#ffe8c0',
    size: 0.02,
    opacity: 0.55,
    driftSpeed: 0.06,
    driftAmplitude: 0.35,
    volumes: [{ center: [2.0, 3.4, 3.2], size: [6.0, 5.2, 6.0] }],
  },
};
