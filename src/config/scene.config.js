const HOUSE_WIDTH = 22.0;
const HOUSE_DEPTH = 24.0;
const PATIO_WIDTH = 11.2;
const PATIO_DEPTH = 11.6;

const DOUBLE_HEIGHT = 6.2;
const WING_HEIGHT = 4.3;
const MEZZANINE_Y = 2.75;
const MEZZANINE_SLAB = 0.2;

const WALL_THICKNESS = 0.36;
const FLOOR_THICKNESS = 0.4;
const CEILING_THICKNESS = 0.32;

const HALF_HOUSE_W = HOUSE_WIDTH / 2;
const HALF_HOUSE_D = HOUSE_DEPTH / 2;
const HALF_PATIO_W = PATIO_WIDTH / 2;
const HALF_PATIO_D = PATIO_DEPTH / 2;

const FRAME_MOUNT_PROUD = 0.045;

export const SCENE_CONFIG = {
  dpr: [1, 2],
  cameraFov: 54,
  cameraNear: 0.15,
  cameraFar: 140,
  toneMappingExposure: 1.04,

  room: {
    width: HOUSE_WIDTH,
    depth: HOUSE_DEPTH,
    height: DOUBLE_HEIGHT,
    wingHeight: WING_HEIGHT,
    halfWidth: HALF_HOUSE_W,
    halfDepth: HALF_HOUSE_D,
    patioHalfWidth: HALF_PATIO_W,
    patioHalfDepth: HALF_PATIO_D,
    wallThickness: WALL_THICKNESS,
    floorThickness: FLOOR_THICKNESS,
    ceilingThickness: CEILING_THICKNESS,
    baseboardHeight: 0.14,
    baseboardDepth: 0.028,
  },

  floorLayers: {
    subfloorTopY: 0.0,
    woodThickness: 0.016,
    woodTopY: 0.016,
    stoneThickness: 0.02,
    stoneTopY: 0.02,
    zelligeThickness: 0.006,
    zelligeTopY: 0.026,
    rugThickness: 0.018,
    rugBaseY: 0.016,
  },

  mezzanine: {
    floorY: MEZZANINE_Y,
    slabThickness: MEZZANINE_SLAB,
    deckMinX: -3.2,
    deckMaxX: HALF_PATIO_W,
    deckMinZ: -HALF_HOUSE_D,
    deckMaxZ: -6.8,
    landingMinX: -HALF_PATIO_W,
    landingMaxX: -3.2,
    landingMinZ: -HALF_HOUSE_D,
    landingMaxZ: -9.8,
    railHeight: 1.04,
    stairMinX: -5.15,
    stairMaxX: -3.3,
    stairStartZ: -5.6,
    stairEndZ: -9.8,
    stepCount: 16,
  },

  skylight: {
    width: 6.2,
    depth: 7.4,
    wellHeight: 0.46,
    louverCount: 9,
    louverThickness: 0.09,
    louverHeight: 0.24,
    glassThickness: 0.04,
  },

  salon: {
    centerZ: 8.9,
    minZ: HALF_PATIO_D,
    maxZ: HALF_HOUSE_D,
    benchDepth: 1.05,
    seatHeight: 0.44,
    woodBaseHeight: 0.16,
    mattressHeight: 0.28,
    backrestHeight: 0.44,
    tableSize: [2.1, 0.38, 1.25],
    rugSize: [7.4, 4.3],
  },

  wallMounts: {
    leftX: -HALF_HOUSE_W + FRAME_MOUNT_PROUD,
    rightX: HALF_HOUSE_W - FRAME_MOUNT_PROUD,
    northZ: -HALF_HOUSE_D + FRAME_MOUNT_PROUD,
    southZ: HALF_HOUSE_D - FRAME_MOUNT_PROUD,
    centerY: 2.04,
    frontRowZ: 3.35,
    backRowZ: -3.35,
    leftRotation: [0, Math.PI / 2, 0],
    rightRotation: [0, -Math.PI / 2, 0],
  },

  frame: {
    canvasWidth: 2.76,
    canvasHeight: 1.66,
    borderThickness: 0.085,
    borderDepth: 0.09,
    matPadding: 0.11,
    backingOffset: -0.02,
    canvasOffset: 0.022,
    plaqueOffsetY: -1.09,
    plaqueWidth: 0.72,
    plaqueHeight: 0.18,
    plaqueDepth: 0.016,
  },

  desk: {
    position: [0, 0, 0.2],
    rotation: [0, 0, 0],
    pedestalWidth: 1.74,
    pedestalHeight: 0.94,
    pedestalDepth: 0.94,
    plinthWidth: 1.86,
    plinthHeight: 0.08,
    plinthDepth: 1.06,
    topSlabThickness: 0.068,
    placardWidth: 0.96,
    placardHeight: 0.036,
    placardDepth: 0.58,
    placardTilt: 0.2,
    focusTargetY: 1.12,
  },

  colors: {
    background: '#dce7f3',
    fog: '#eae3d6',
    wall: '#f2eadc',
    wallWarmAccent: '#ebe0ce',
    wallArchTrim: '#dfd2be',
    ceiling: '#f8f4ec',
    cedarWood: '#6d4528',
    cedarDark: '#4a2e1a',
    oakLight: '#b9936a',
    wroughtIron: '#1d1c1e',
    darkBronze: '#25211e',
    brass: '#c9a152',
    zelligeEmerald: '#0a5c46',
    zelligeBlue: '#1e3a8a',
    terracotta: '#b85c3a',
    linenCurtain: '#f6f1e7',
    skylightGlass: '#e8f3ff',
    floor: '#e6dccb',
    floorInlay: '#c6a05c',
    baseboard: '#d6c8b2',
    deskBody: '#efe6d8',
    deskTop: '#5f3b22',
    frameIdle: '#26211d',
    frameMat: '#fbf9f4',
    plaque: '#e6dccb',
    accentBlue: '#1e3a8a',
    accentEmerald: '#047857',
    skyLightColor: '#fffaf0',
    groundBounceColor: '#d9c0a0',
    sunColor: '#ffefd0',
    exteriorGround: '#d8cbb7',
    exteriorGrass: '#5c7548',
    oliveFoliage: '#546b42',
    bougainvillea: '#b52b5e',
  },

  materials: {
    wallRoughness: 0.78,
    floorRoughness: 0.42,
    floorMetalness: 0.04,
    woodRoughness: 0.4,
    ironMetalness: 0.85,
    ironRoughness: 0.34,
    frameRoughness: 0.34,
    frameMetalness: 0.2,
    deskRoughness: 0.55,
  },

  fog: {
    density: 0.011,
  },

  lighting: {
    environmentIntensity: 0.54,
    ambientIntensity: 0.18,
    hemisphereIntensity: 0.68,
    directionalIntensity: 3.0,
    directionalPosition: [14, 18, 11],
    shadowMapSize: 2048,
    shadowCameraBounds: 15.5,
    shadowCameraNear: 2,
    shadowCameraFar: 46,
    shadowBias: -0.00045,
    shadowNormalBias: 0.032,
    salonLampIntensity: 1.85,
    deskLampIntensity: 1.65,
    chandelierIntensity: 2.0,
    exhibitSpotIdleIntensity: 0.55,
    exhibitSpotFocusedIntensity: 2.2,
    exhibitSpotAngle: 0.54,
    exhibitSpotPenumbra: 0.78,
    exhibitSpotDistance: 8.0,
    exhibitSpotOffsetUp: 1.95,
    exhibitSpotOffsetOut: 1.5,
  },

  postprocessing: {
    aoRadius: 1.35,
    aoIntensity: 2.35,
    aoDistanceFalloff: 0.9,
    bloomThreshold: 1.15,
    bloomIntensity: 0.24,
    vignetteOffset: 0.36,
    vignetteDarkness: 0.34,
  },
};
