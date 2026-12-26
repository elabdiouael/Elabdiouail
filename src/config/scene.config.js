/**
 * Camera, palette, surface materials, exhibit display dimensions and
 * post-processing. Floorplan lives in museum.config.js, lights in lighting.config.js.
 */
export const SCENE_CONFIG = {
  /** Architectural photography lens at 1.65 m eye height (see player.config). */
  cameraFov: 52,
  cameraNear: 0.08,
  cameraFar: 260,

  /** Mip level offset of color textures: below 0 = sharper print on plaques (too low flickers). */
  textureSharpness: -0.4,

  fog: { color: '#efe2cf', density: 0.006 },

  /** Brightest matte albedo any lit surface may have (museum white plaster). */
  albedoCap: '#e2e0da',

  colors: {
    plaster: '#e4ded3',
    concrete: '#cbbfab',
    /** Rammed earth: the mean of its own layers, so the texture shows its true colours. */
    earth: '#c0a98e',
    /** Deep ink plaster of the cinema. */
    charcoal: '#2c2d31',
    floorStone: '#d3c5ab',
    parquet: '#a88058',
    oak: '#b98352',
    leather: '#3b2b21',
    steel: '#1d1f23',
    /** Champagne-bronze anodized picture frames (CV plaques). */
    frame: '#8a7458',
    /** Shadow gap at the foot of the walls (unlit: it is always in the dark). */
    reveal: '#0c0b0a',
    ceiling: '#e2ddd4',
    ceilingDark: '#1d1d20',
    accentBlue: '#1E3A8A',
    accentEmerald: '#047857',
    trunk: '#5b4b3d',
  },

  /** Anisotropic filtering per kind of map: relief, occlusion and baked light need far less than color. */
  anisotropy: { color: 8, detail: 3, lightmap: 2 },

  /** Opaque draw order: shell depth pre-pass, then everything (0), then the shell itself. */
  renderOrder: { depth: -10, shell: 10 },

  /** Scanned PBR surfaces: `tile` = meters per texture repeat. */
  materials: {
    /** Polished travertine: sharp enough to mirror the room probe, matte at the joints. */
    floor: { tile: 3.2, roughness: 0.3, roughnessRange: [0.16, 0.3], jointRoughness: 0.8, normalScale: 0.12, envMapIntensity: 0.95, joint: [1.2, 1.2], jointWidth: 0.0025, jointDarken: 0.72, tileVariation: 0.035 },
    /** Oiled oak herringbone. */
    parquet: { tile: 2.4, roughness: 0.62, normalScale: 0.55 },
    /** Wall finishes drawn in Blender (scripts/blender/surfaces): the tile is the size they were drawn for. */
    plaster: { tile: 2.4, roughness: 0.94, normalScale: 0.7, aoMapIntensity: 0.6 },
    concrete: { tile: 2.4, roughness: 0.92, normalScale: 0.9 },
    earth: { tile: 4, roughness: 1, normalScale: 1 },
    charcoal: { tile: 2.4, roughness: 0.9, normalScale: 0.6, aoMapIntensity: 0.45, envMapIntensity: 0.4 },
    /** Cinema textiles and timber. */
    carpet: { tile: 0.42, useAlbedo: false, roughness: 1, normalScale: 1.5, envMapIntensity: 0.15 },
    acoustic: { tile: 0.7, roughness: 1, normalScale: 0.8, envMapIntensity: 0.15 },
    velvet: { tile: 0.6, roughness: 0.85, normalScale: 0.6, sheen: 0.6, sheenRoughness: 0.4, envMapIntensity: 0.2 },
    timber: { tile: 1.4, roughness: 0.5, normalScale: 0.4, envMapIntensity: 0.5 },
    /** `toneRange` = per-slat brightness spread (instance colors). */
    oak: { tile: 1.4, roughness: 0.58, normalScale: 0.5, toneRange: [0.84, 1.06] },
    /** Dark acoustic felt behind slatted walls. */
    felt: { color: '#1c1a18', roughness: 1 },
    leather: { tile: 0.9, roughness: 0.62, normalScale: 0.7 },
    steel: { metalness: 0.85, roughness: 0.34 },
    frame: { metalness: 0.75, roughness: 0.32 },
    /**
     * Painted ceiling: down-facing normals would sample the HDRI's brown ground,
     * so IBL is damped and a faint emissive stands in for floor bounce light.
     */
    ceiling: { envMapIntensity: 0.18, normalScale: 0.12, bounce: '#f4ecdf', bounceIntensity: 0.14, bounceDark: '#1c1814' },
    /** Lightweight architectural glass: no transmission pass. */
    glass: {
      color: '#eef5fb',
      transparent: true,
      opacity: 0.07,
      roughness: 0.03,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.0,
      depthWrite: false,
    },
  },

  /** Museum-grade 16:9 video displays. */
  station: {
    centerY: 1.75,
    bezel: 0.03,
    depth: 0.045,
    wallGap: 0.03,
    bezelColor: '#1a1c20',
    bezelMetalness: 0.75,
    bezelRoughness: 0.32,
    screenEmissive: 1.55,
    coverGlassOpacity: 0.07,
    coverGlassRoughness: 0.08,
    plaque: { w: 0.42, h: 0.3, y: 1.32, gap: 0.18, tilt: 0.12, depth: 0.018 },
    slats: { w: 3.4, h: 3.24, slat: 0.045, gap: 0.035, depth: 0.04, standoff: 0.015 },
    /** Static title card; its motion is drawn by the screen shader (no uploads). */
    canvas: { width: 1280, height: 720, anisotropy: 8 },
  },

  /**
   * CV feature wall: honed dark-stone panel (0.04 m deep, 0.02 m off the wall, warm
   * perimeter halo) carrying the signage 0.03 m proud on pins. `standoff` = wall → signage.
   */
  cvHeader: {
    w: 5.4, h: 1.95, centerY: 2.15, standoff: 0.09, pinRadius: 0.011, canvasWidth: 2368,
    panel: { pad: 0.3, padBottom: 0.62, depth: 0.04, wallGap: 0.02, color: '#9a7656', halo: { color: '#ffc78a', opacity: 0.5, spread: 0.55 } },
    cta: { w: 1.1, h: 0.22, y: -1.32, canvasWidth: 880 },
  },
  dropShadow: { opacity: 0.38, spread: 0.12, offsetY: -0.05, textureSize: 256 },
  skills: {
    position: [-8, 0, 1.0], w: 2.2, d: 0.95, h: 0.92, topTilt: 0.22, canvasWidth: 1400, capColor: '#cdbd9f',
    /** Angled illuminated skills display on the front half of the travertine plinth. */
    displayDepth: 0.44,
    /** Glass vitrine on the back half: one core sample per pillar of skills, one layer per skill (`tones` = its lowest and highest layer). */
    vitrine: {
      z: -0.23, depth: 0.42, height: 0.5, inset: 0.35, frame: 0.03,
      frameColor: '#6a5236', glassOpacity: 0.05,
      core: { radius: 0.058, height: 0.4, foot: 0.018, gap: 0.004, segments: 40, roughness: 0.12, glow: 0.3, footColor: '#c79a58' },
      tones: [['#0b1c52', '#3f6fd8'], ['#013826', '#2fa877'], ['#5a2c10', '#dc9a3c'], ['#3c1220', '#c85a4a']],
    },
  },
  reception: {
    position: [0, 0, 3.3], w: 2.6, d: 0.85, h: 1.06, canvasWidth: 1800,
    /** Visitor Terminal display standing on the desk (offset [x, z] from the desk center). */
    terminal: { offset: [0.72, -0.05], size: [0.46, 0.3], tilt: 0.2, standHeight: 0.07, emissive: 1.25, canvas: [920, 600] },
    /** Desk dressing: [slot, x, z, height, rotY] relative to the desk center, on the top. */
    props: [
      ['deskLamp', -1.0, -0.12, 0.48, 0.6],
      ['books', -0.45, -0.18, 0.12, 0.2],
      ['woodenBowl', 0.2, -0.2, 0.08, 0],
    ],
  },

  contactShadow: { opacity: 0.42, y: 0.003, textureSize: 128 },

  /** Grounding detail for desks, monoliths and plinths: shadow-gap toe-kick, 2700K LED, chamfered cap. */
  grounding: {
    toeHeight: 0.08,
    toeInset: 0.07,
    toeColor: '#1f1c19',
    ledColor: '#ffc98e',
    ledIntensity: 2.6,
    capHeight: 0.04,
    capOverhang: 0.015,
    capBevel: 0.008,
    floorGlow: { opacity: 0.42, spread: 0.55, color: '#ffc58a', textureSize: 128 },
  },

  postprocessing: {
    /** Samples per pixel along edges (as many as the graphics card allows, up to this). */
    samples: 4,
    /** Contact shade: reach in meters and as a share of the screen, strength, angle it ignores. */
    aoRadius: 0.45,
    aoMaxReach: 0.14,
    aoIntensity: 1.5,
    aoBias: 0.06,
    /** Nothing real in the museum shines above this (highlights reach about 1300): a pixel that does is a fault of the graphics card. */
    brightestLight: 4000,
    bloomThreshold: 1.15,
    bloomSmoothing: 0.08,
    bloomIntensity: 0.26,
    bloomRadius: 0.6,
    /** Mip levels of the bloom blur (8 by default; 5 = 6 fewer full-screen passes). */
    bloomLevels: 5,
    /** Film grade: S-curve amount 0..1, saturation, RGB white balance (cools the warm fixtures a touch). */
    contrast: 0.3,
    saturation: 1.08,
    whiteBalance: [0.965, 1.0, 1.05],
    grain: 0.014,
    /** Sharpening that comes with the enlargement (0 = none). */
    enlargeSharpen: 0.35,
    vignetteOffset: 0.32,
    vignetteDarkness: 0.42,
  },
};
