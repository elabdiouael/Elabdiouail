/**
 * Camera, palette, surface materials, exhibit display dimensions and
 * post-processing. Floorplan lives in museum.config.js, lights in lighting.config.js.
 */
export const SCENE_CONFIG = {
  /** Architectural photography lens at 1.65 m eye height (see player.config). */
  cameraFov: 50,
  cameraNear: 0.08,
  cameraFar: 260,

  fog: { color: '#e8edf2', density: 0.0055 },

  colors: {
    plaster: '#efece6',
    concrete: '#b9b2a6',
    floorStone: '#d9cdb8',
    oak: '#b88a5c',
    leather: '#3b2b21',
    steel: '#17181b',
    reveal: '#26241f',
    ceiling: '#f3f1ec',
    accentBlue: '#1E3A8A',
    accentEmerald: '#047857',
    courtyardWall: '#cdbb9f',
    courtyardPaving: '#cfc4b2',
    trunk: '#5b4b3d',
    grassTint: '#8d8a66',
  },

  /** Scanned PBR surfaces: `tile` = meters per texture repeat. */
  materials: {
    floor: { tile: 3.6, roughness: 0.5, normalScale: 0.3, envMapIntensity: 0.8, joint: [1.2, 0.6], jointWidth: 0.004, jointDarken: 0.6, tileVariation: 0.05 },
    plaster: { tile: 2.6, roughness: 0.96, normalScale: 0.15 },
    /**
     * Painted ceiling: down-facing normals would sample the HDRI's brown ground,
     * so IBL is damped and a faint emissive stands in for floor bounce light.
     */
    ceiling: { envMapIntensity: 0.18, normalScale: 0.08, bounce: '#f4efe6', bounceIntensity: 0.16 },
    concrete: { tile: 3.2, roughness: 0.9, normalScale: 0.55 },
    oak: { tile: 1.4, roughness: 0.58, normalScale: 0.5 },
    leather: { tile: 0.9, roughness: 0.62, normalScale: 0.7 },
    steel: { metalness: 0.85, roughness: 0.34 },
    /** Lightweight architectural glass: no transmission pass. */
    glass: {
      color: '#eef5fb',
      transparent: true,
      opacity: 0.12,
      roughness: 0.04,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.7,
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
    slats: { w: 3.5, h: 3.9, slat: 0.045, gap: 0.035, depth: 0.04, standoff: 0.015 },
    canvas: { width: 1280, height: 720, fps: 14 },
  },

  cvHeader: { w: 7.4, h: 2.7, centerY: 2.6, standoff: 0.045, pinRadius: 0.012, canvasWidth: 2368 },
  timeline: { w: 1.5, h: 2.05, centerY: 1.75, standoff: 0.06, depth: 0.05, glow: 1.4, canvasWidth: 600 },
  skills: { position: [-12, 0, 1.6], w: 2.4, d: 1.05, h: 0.92, topTilt: 0.22, canvasWidth: 1400 },
  reception: { position: [0, 0, 4.6], w: 3.0, d: 0.95, h: 1.08, glowHeight: 0.04, canvasWidth: 1800 },

  contactShadow: { opacity: 0.42, y: 0.003, textureSize: 128 },

  postprocessing: {
    aoRadius: 0.55,
    aoIntensity: 2.0,
    aoDistanceFalloff: 1.0,
    aoDenoiseRadius: 12,
    aoColor: '#000000',
    bloomThreshold: 1.15,
    bloomSmoothing: 0.08,
    bloomIntensity: 0.16,
    bloomRadius: 0.6,
    contrast: 0.06,
    brightness: 0.0,
    grain: 0.025,
    vignetteOffset: 0.32,
    vignetteDarkness: 0.42,
  },
};
