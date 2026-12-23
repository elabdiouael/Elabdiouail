/**
 * Museum lighting rig (color temperatures noted per light). Every intensity,
 * color and placement used by src/scene/lighting & atmosphere lives here.
 *
 * Budget: ONE shadowed sun + tiered RectAreaLights (sky portals, a warm floor
 * bounce, and a small pool that follows the playing cinema screens) + 2 warm
 * practical point lights. Gallery "spotlights" are baked light-cone decals on
 * the walls, so they cost no per-pixel lighting at all.
 */

/**
 * Late-afternoon golden sun from the south-west (+Z): it rakes through the
 * atrium skylight onto the reception and lights the courtyard's back fence,
 * while the galleries keep soft, glare-free north light.
 */
const SUN_DIRECTION = [-0.42, 1, 0.5];

export const LIGHTING_CONFIG = {
  renderer: {
    /** AgX is applied once, in the post-processing ToneMapping effect. */
    exposure: 1.1,
  },

  /** HDRI is used for IBL only; the visible sky is the procedural SkyDome. */
  environment: {
    intensity: 0.48,
    rotationY: 2.4,
  },

  fill: {
    /** Warm interior bounce (sunlit travertine + oak), not a cool overcast sky. */
    hemisphereIntensity: 0.4,
    hemisphereSky: '#ffeedd',
    hemisphereGround: '#c9a77c',
  },

  /** ~4500K golden sun: the ONLY shadow caster (static, baked once). */
  sun: {
    color: '#ffd7a3',
    intensity: 4.4,
    direction: SUN_DIRECTION,
    distance: 40,
    target: [0, 0, 0],
    shadowBounds: { min: [-12.4, -0.1, -12.8], max: [12.4, 5.2, 8.4] },
    shadowMargin: 0.3,
    shadowBias: -0.00035,
    shadowNormalBias: 0.03,
  },

  /** ~6200K soft sky bounce (RectAreaLight, no shadows); none on Performance. */
  portals: {
    color: '#eef3ff',
    panels: [
      { key: 'skylight', pos: [-0.6, 4.95, 5.0], normal: [0, -1, 0], size: [4, 3.2], intensity: 2.6, tier: 'high' },
      { key: 'glazing', pos: [0, 1.9, -6.8], normal: [0, 0, 1], size: [8, 3.6], intensity: 1.8, tier: 'ultra' },
      // Sunlit travertine under the skylight bouncing warm light up onto walls and ceiling.
      { key: 'floorBounce', pos: [-0.6, 0.06, 4.9], normal: [0, 1, 0], size: [3.2, 2.6], intensity: 1.1, color: '#ffcf9a', tier: 'high' },
    ],
  },

  /** Matte-black ceiling tracks with adjustable heads aimed at every exhibit. */
  track: {
    /** Head offset from the lit face, and how far the head hangs below the rail. */
    standoff: 1.15,
    headDrop: 0.16,
    railInset: 0.5,
    railWidth: 0.04,
    railHeight: 0.035,
    headRadius: 0.042,
    headLength: 0.16,
    color: '#141518',
    lensColor: '#ffd9ae',
    lensEmissive: 3.2,
    /** What a head throws on the sculpture under it, in candela (its plinth is lightmapped). */
    key: { color: '#ffe2c4', intensity: 26 },
  },

  /** Baked ~2900K light-cone pools on the walls (additive decals, zero lighting cost). */
  wallWash: {
    color: '#fff1dc',
    opacity: 0.26,
    textureSize: 256,
    /** Decal tops sit just under the track heads (ceiling); `offsetY` from the exhibit center. */
    sizes: {
      project: { w: 3.6, h: 3.4, offsetY: 0.35 },
      cvHeader: { w: 6.4, h: 2.6, offsetY: 0.0 },
      timeline: { w: 1.9, h: 3.3, offsetY: 0.5 },
      /** Framed prints: width = frame + `pad`. */
      art: { pad: 0.9, h: 2.6, offsetY: 0.45 },
    },
  },

  /** Concealed warm LED coves (instanced emissive strips, bloom catches them). */
  cove: { color: '#ffdcb6', intensity: 3.2, featureGlow: { opacity: 0.6, textureSize: 128 } },

  /** Warm ~2700K practicals with physical falloff (no shadows). */
  practicals: {
    nookLamp: { color: '#ffb36b', intensity: 5.5, distance: 4.5, decay: 2 },
    reception: { color: '#ffca91', intensity: 2.4, distance: 4.2, decay: 2, pos: [0, 2.3, 4.6] },
  },

  /** Additive light shafts streaming down from the atrium skylight along the sun. */
  sunbeams: {
    color: '#ffe6c2',
    opacity: 0.05,
    fresnelPower: 1.6,
    direction: SUN_DIRECTION,
    beams: [
      { top: [-1.6, 5.0, 4.2], length: 5.8, radiusTop: 0.8, radiusBottom: 1.2 },
      { top: [0.5, 5.0, 5.9], length: 5.8, radiusTop: 0.75, radiusBottom: 1.1 },
    ],
  },

  /** ~120 golden dust motes drifting in the sunlit skylight air. */
  dust: {
    color: '#ffe8c0',
    size: 0.02,
    opacity: 0.55,
    driftSpeed: 0.06,
    driftAmplitude: 0.3,
    volumes: [
      { center: [0.4, 2.3, 3.6], size: [4.0, 4.0, 4.0] },
      // Courtyard sun shafts beyond the lounge glazing.
      { center: [0, 1.8, -9.4], size: [7.0, 3.2, 3.0] },
    ],
  },

  /**
   * Eye adaptation: exposure eases toward base × zone factor × the factor of any
   * bright aperture the visitor looks at (lowered toward the sunlit courtyard,
   * raised in the dark cinema). Eyes adapt to light faster than to darkness.
   */
  adaptation: {
    zones: { atrium: 1.0, lounge: 0.94, wingA: 1.02, wingB: 1.22, auditorium: 1.3 },
    apertures: [{ zone: 'lounge', dir: [0, 0, -1], factor: 0.84, sharpness: 2.5 }],
    /** Seated in the cinema / facing the courtyard (Phase 2 reactions). */
    seated: { cinema: 1.08, courtyard: 0.92 },
    rateToBright: 2.4,
    rateToDark: 0.8,
  },

  /** Live screen bounce: RectAreaLights that follow the playing screens and take their average color. */
  screenBounce: { intensity: 1.6, offset: 0.7, sampleMs: 220, minLevel: 0.12, cinemaBoost: 1.5 },

  /** Per-room reflection probes (PMREM cube captures at eye height, baked once after loading). */
  probes: {
    /** Rooms lit by their own probe; without lightmaps the dark cinema keeps the HDRI. */
    zones: { baked: ['atrium', 'lounge', 'wingA', 'wingB', 'auditorium'], realtime: ['atrium', 'lounge', 'wingA'] },
    /** Shared by the HDRI and every probe, so entering a room never recompiles a shader. */
    resolution: 256,
    height: 1.6, near: 0.05, far: 40,
    /** IBL strength of each room's probe: a captured room is already at its true brightness. */
    intensity: { baked: 1, realtime: 0.8 },
    zoneIntensity: { baked: {}, realtime: { lounge: 0.55 } },
    fadeSeconds: 0.45,
    /** Frames between two rooms when probes are re-captured live (mood / lighting change). */
    refreshEvery: 3,
  },

  /**
   * Cinema up-down wall sconces (brushed bronze cylinders): each casts a soft
   * scalloped wash up AND down the charcoal wall (additive, zero light cost) and
   * dims with the cinema mood. Mounts: [wallId, along, side].
   */
  sconces: {
    mounts: [
      ['atriumEast', 3.3, 1], ['east', 7.3, -1],
      ['cinemaDivide', 8.62, 1], ['southB', 7.9, -1],
    ],
    y: 2.05,
    radius: 0.045,
    height: 0.3,
    standoff: 0.06,
    bodyColor: '#6a5236',
    slotColor: '#ffcf96',
    slotIntensity: 3.2,
    wash: { w: 0.85, h: 1.35, gap: 0.02, color: '#ffc98e', opacity: 0.34, textureSize: 128 },
  },
};
