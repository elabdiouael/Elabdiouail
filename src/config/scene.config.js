/**
 * Camera, palette, surface materials, exhibit display dimensions and
 * post-processing. Floorplan lives in museum.config.js, lights in lighting.config.js.
 */
export const SCENE_CONFIG = {
  /** Architectural photography lens at 1.65 m eye height (see player.config). */
  cameraFov: 52,
  cameraNear: 0.08,
  cameraFar: 260,

  fog: { color: '#efe2cf', density: 0.006 },

  /** Brightest matte albedo any lit surface may have (museum white plaster). */
  albedoCap: '#e2e0da',

  colors: {
    plaster: '#e2d8c6',
    concrete: '#d2b893',
    charcoal: '#3a332d',
    floorStone: '#cfbc9c',
    oak: '#b98352',
    leather: '#3b2b21',
    steel: '#1d1f23',
    /** Champagne-bronze anodized picture frames (CV plaques). */
    frame: '#8a7458',
    reveal: '#26241f',
    ceiling: '#e2ddd4',
    ceilingDark: '#2e2925',
    accentBlue: '#1E3A8A',
    accentEmerald: '#047857',
    trunk: '#5b4b3d',
  },

  /** Scanned PBR surfaces: `tile` = meters per texture repeat. */
  materials: {
    floor: { tile: 3.2, roughness: 0.42, roughnessRange: [0.34, 0.46], jointRoughness: 0.86, normalScale: 0.3, envMapIntensity: 0.95, joint: [1.2, 0.6], jointWidth: 0.004, jointDarken: 0.55, tileVariation: 0.06 },
    plaster: { tile: 2.6, roughness: 0.96, normalScale: 0.15 },
    concrete: { tile: 3.2, roughness: 0.88, normalScale: 0.5 },
    /** Deep warm limewash for the cinema hall: low IBL so the screens pop. */
    charcoal: { tile: 2.2, roughness: 0.92, normalScale: 0.35, envMapIntensity: 0.55 },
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
    ceiling: { envMapIntensity: 0.18, normalScale: 0.08, bounce: '#f4ecdf', bounceIntensity: 0.14, bounceDark: '#1c1814' },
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
    screenW: 2.4,
    screenH: 1.35,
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
    slats: { w: 3.4, h: 3.5, slat: 0.045, gap: 0.035, depth: 0.04, standoff: 0.015 },
    canvas: { width: 1280, height: 720, fps: 14 },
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
  /** Floating framed plaques: 0.03 m off the wall on pin-standoffs, soft drop shadow. */
  /** `backlight` = faint emissive glow of the printed acrylic (lit mostly by the track heads). */
  timeline: { backlight: 0.2, w: 1.2, h: 1.64, centerY: 1.62, standoff: 0.03, depth: 0.022, frame: 0.014, spacing: 1.9, canvasWidth: 600 },
  dropShadow: { opacity: 0.38, spread: 0.12, offsetY: -0.05, textureSize: 256 },
  skills: {
    position: [-8, 0, 1.0], w: 2.2, d: 0.95, h: 0.92, topTilt: 0.22, canvasWidth: 1400, capColor: '#cdbd9f',
    /** Angled illuminated skills display on the front half of the travertine plinth. */
    displayDepth: 0.44,
    /** Glass display vitrine on the back half with a rotating spatial-node artifact. */
    vitrine: {
      z: -0.23, depth: 0.42, height: 0.5, inset: 0.35, frame: 0.03,
      frameColor: '#6a5236', glassOpacity: 0.12,
      artifactRadius: 0.13, latticeColor: '#7fd1b0', coreColor: '#ffd9a8', coreIntensity: 2.4,
      uplightColor: '#ffc98e', lightIntensity: 0.6, lightDistance: 1.6, spinSpeed: 0.25,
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
    aoRadius: 0.45,
    aoIntensity: 1.5,
    aoDistanceFalloff: 1.0,
    aoDenoiseRadius: 12,
    aoColor: '#000000',
    bloomThreshold: 1.15,
    bloomSmoothing: 0.08,
    bloomIntensity: 0.26,
    bloomRadius: 0.6,
    /** Mip levels of the bloom blur (8 by default; 5 = 6 fewer full-screen passes). */
    bloomLevels: 5,
    contrast: 0.06,
    brightness: 0.0,
    grain: 0.02,
    vignetteOffset: 0.32,
    vignetteDarkness: 0.42,
  },
};
