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
  cameraFov: 52,
  cameraNear: 0.15,
  cameraFar: 140,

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

  /**
   * Physically separated floor elevations (no coplanar visible faces):
   * limestone subfloor top y=0 · hardwood top y=0.006 · brass trims 1.5mm proud
   * · zellige ribbon 4mm on limestone · rug slab resting 0.5mm above hardwood.
   */
  floorLayers: {
    subfloorTopY: 0.0,
    subfloorThickness: 0.06,
    woodThickness: 0.006,
    woodTopY: 0.006,
    stoneTopY: 0.0,
    trimWidth: 0.045,
    trimHeight: 0.0075,
    zelligeThickness: 0.004,
    zelligeTopY: 0.004,
    rugThickness: 0.014,
    rugBaseY: 0.0065,
    stoneZone: { width: 9.2, depth: 10.0, centerZ: -0.4 },
    inlayStripWidth: 0.24,
    woodTileMeters: 2.4,
    stoneTileMeters: 2.0,
  },

  rug: {
    bevelStart: 0.94,
    roughness: 0.94,
    sheen: 0.45,
    sheenRoughness: 0.8,
    sheenColor: '#efe3cf',
    normalScale: 0.3,
    tasselCount: 40,
    tasselLength: 0.11,
    tasselWidth: 0.018,
    tasselThickness: 0.005,
    tasselColor: '#e5dac6',
  },

  /** Procedural hand-knotted wool treatment applied over the rug artwork. */
  rugWool: {
    supersample: 2,
    edgeBlurPx: 0.8,
    abrash: 0.07,
    knotContrast: 0.035,
    fibreNoise: 0.16,
    desaturate: 0.22,
    wear: 0.05,
    warmTint: [1.0, 0.97, 0.92],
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
    tableZ: 9.2,
    consoleZ: 11.38,
    mainBenchGlbPillows: [
      { x: -1.5, slot: 'pillowChevron', yaw: 0.12 },
      { x: 3.62, slot: 'pillowStripe', yaw: -0.3 },
    ],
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

  /** Architectural micro-details (switches at 1.1 m, outlets at 0.3 m, niches, prints). */
  microDetails: {
    switchSize: [0.08, 0.12],
    outletSize: [0.08, 0.12],
    plateDepth: 0.008,
    plateColor: '#f3efe6',
    socketColor: '#5a554e',
    plates: [
      { type: 'switch', pos: [-6.3, 1.1, -5.62], yaw: 0 },
      { type: 'outlet', pos: [-6.8, 0.3, -5.62], yaw: 0 },
      { type: 'switch', pos: [6.3, 1.1, 5.62], yaw: Math.PI },
      { type: 'outlet', pos: [6.8, 0.3, 5.62], yaw: Math.PI },
      { type: 'switch', pos: [-6.3, 1.1, 5.62], yaw: Math.PI },
      { type: 'outlet', pos: [6.8, 0.3, -5.62], yaw: 0 },
    ],
    nicheSize: [0.56, 0.7],
    nicheFrame: 0.07,
    nicheProud: 0.05,
    nicheBackColor: '#e9dcc6',
    uplightColor: '#ffc887',
    uplightGlow: 0.22,
    ledStripIntensity: 2.6,
    niches: [
      { pos: [-5.42, 1.75, 0], yaw: Math.PI / 2 },
      { pos: [5.42, 1.75, 0], yaw: -Math.PI / 2 },
    ],
    printSize: [0.5, 0.68],
    printFrame: 0.025,
    printDepth: 0.025,
    printFrameColor: '#b48b62',
    printPixels: [512, 696],
    printInk: '#2b2a27',
    printPaper: '#f6f1e6',
    printAccents: ['#0e5b47', '#1e3a8a', '#b85c3a', '#d9c7a5'],
    prints: [
      { pos: [-5.78, 1.8, 0], yaw: -Math.PI / 2, variant: 0 },
      { pos: [5.78, 1.8, 0], yaw: Math.PI / 2, variant: 1 },
    ],
  },

  railing: {
    postSize: 0.054,
    rodRadius: 0.017,
    plateSize: 0.13,
    plateThickness: 0.01,
    treadThickness: 0.075,
    treadBevel: 0.012,
    stringerOffset: 0.55,
    bracketWidth: 0.07,
    bracketHeight: 0.06,
  },

  recessedCan: {
    trimRadius: 0.1,
    baffleRadius: 0.075,
    depth: 0.035,
    lensInset: 0.004,
    lensRadius: 0.05,
    trimColor: '#f4f1ea',
    baffleColor: '#26231f',
    lensEmissive: '#ffd9a0',
    lensIntensity: 3.2,
  },

  tablet: {
    bezel: 0.026,
    bezelColor: '#1f2227',
    bezelMetalness: 0.8,
    bezelRoughness: 0.3,
    pixelScale: 2,
    screenGlow: 0.004,
    /** Paper-white prints under skylight + lamp clip to pure white; tint keeps detail. */
    screenTint: '#d6d1c7',
    glassGap: 0.0035,
    glassOpacity: 0.08,
    glassEnvIntensity: 1.6,
  },

  colors: {
    background: '#dce7f3',
    fog: '#eae3d6',
    wall: '#ece2d1',
    wallWarmAccent: '#ebe0ce',
    wallArchTrim: '#dfd2be',
    ceiling: '#f8f4ec',
    cedarWood: '#6d4528',
    cedarDark: '#4a2e1a',
    oakLight: '#b9936a',
    wroughtIron: '#1d1f23',
    darkBronze: '#26221f',
    brass: '#c9a152',
    zelligeEmerald: '#0a5c46',
    zelligeBlue: '#1e3a8a',
    terracotta: '#b85c3a',
    linenCurtain: '#f6f1e7',
    skylightGlass: '#e8f3ff',
    floor: '#e6dccb',
    floorOakAlbedo: '#c9a074',
    limestoneAlbedo: '#d9c9ad',
    floorInlay: '#c6a05c',
    baseboard: '#d6c8b2',
    deskBody: '#efe6d8',
    deskTop: '#5f3b22',
    upholsteryBack: '#e8dfd0',
    upholsterySeat: '#ece4d6',
    bookCharcoal: '#2a2f36',
    bookIvory: '#f3ede1',
    frameIdle: '#26211d',
    frameMat: '#fbf9f4',
    plaque: '#e6dccb',
    accentBlue: '#1e3a8a',
    accentEmerald: '#047857',
    skyLightColor: '#fffaf0',
    groundBounceColor: '#d9c0a0',
    sunColor: '#ffefd0',
    exteriorGround: '#d8cbb7',
    oliveFoliage: '#546b42',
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

  /** Real scanned prop placement & target heights (meters). */
  props: {
    hallPlants: [
      { slot: 'plantBushy', height: 1.75, pos: [-4.85, 4.95], yaw: 0.4 },
      { slot: 'plantTall', height: 1.45, pos: [4.85, 4.95], yaw: 2.2 },
      { slot: 'plantTall', height: 1.5, pos: [-4.85, -4.95], yaw: 1.1 },
      { slot: 'plantBushy', height: 1.7, pos: [4.85, -4.95], yaw: 3.4 },
    ],
    nicheVaseHeight: 0.5,
    nicheSmallPlantHeight: 0.34,
    jugHeight: 0.24,
    shelfVaseHeight: 0.3,
    shelfBooksHeight: 0.26,
    shelfBrassVaseHeight: 0.34,
    deskVaseHeight: 0.34,
    deskBooksHeight: 0.24,
    teapotHeight: 0.2,
    teaCupHeight: 0.07,
    sugarBowlHeight: 0.1,
    lanternHeight: 0.42,
    floorBrassVaseHeight: 0.72,
    pillowHeight: 0.46,
  },

  windows: {
    frameExtraDepth: 0.05,
    frameBar: 0.066,
    mullion: 0.05,
  },

  /** Architectural float glass (MeshPhysicalMaterial params). */
  glass: {
    color: '#f1f7ff',
    /* Screen-space transmission re-renders the whole villa every frame; thin float
       glass reads the same as a transparent reflective pane at a fraction of the cost. */
    transmission: 0,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    ior: 1.5,
    roughness: 0.05,
    thickness: 0.02,
    metalness: 0,
    specularIntensity: 1,
    envMapIntensity: 1.2,
  },

  exterior: {
    groundSize: 104,
    groundTopY: -0.12,
    grassTileMeters: 3.2,
    grassColor: '#8d8a66',
    terraceTopY: -0.04,
    terraceThickness: 0.08,
    patioTileMeters: 1.6,
    plasterTileMeters: 3.0,
    plasterColor: '#dcb98e',
    patioColor: '#c27552',
    copingColor: '#e8dccb',
    /** Scanned shrubs planted along the inside of the garden walls (replaces flat box hedges). */
    wallShrubSpacing: 4.2,
    wallShrubInset: 1.0,
    wallShrubHeights: [1.6, 2.2],
    poolColor: '#1d6570',
    wallHeight: 3.1,
    shrubHeights: [1.5, 1.9],
    oliveCanopyHeight: 2.6,
    oliveCanopyLift: 1.25,
  },

  walls: {
    plasterTileMeters: 2.2,
    plasterNormalScale: 0.55,
    plasterRoughness: 0.95,
    plasterAoIntensity: 0.6,
    dadoHeight: 0.94,
    dadoCenterY: 0.62,
    dadoProud: 0.012,
    zelligeTileMeters: 0.94,
    capMouldingY: 1.115,
    capMouldingHeight: 0.05,
    capMouldingProud: 0.03,
    beadHeight: 0.018,
    beadProud: 0.02,
  },

  fabric: {
    sheen: 0.85,
    sheenRoughness: 0.55,
    sheenColor: '#fffaf0',
    upholsteryNormalScale: 0.7,
    curtainNormalScale: 0.5,
    curtainTransmission: 0,
    curtainThickness: 0.004,
  },

  zellige: {
    textureSize: 1024,
    tilesPerSide: 12,
    /** Share of tiles glazed in the accent (deep blue) instead of the emerald field. */
    accentRatio: 0.07,
    /** ± glaze value drift between hand-cut tiles (0-255 scale). */
    glazeDrift: 26,
    groutWidth: 0.032,
    bevelWidth: 0.1,
    tiltMinDeg: 2,
    tiltMaxDeg: 4,
    roughness: 0.16,
    groutRoughness: 0.92,
    clearcoat: 0.92,
    clearcoatRoughness: 0.14,
    envMapIntensity: 1.3,
    normalScale: 1.0,
    palette: [
      [12, 86, 68],
      [17, 104, 82],
      [20, 78, 64],
      [9, 70, 58],
      [24, 96, 80],
      [28, 62, 118],
    ],
    groutColor: [176, 168, 152],
  },

  /** Exhibit spotlights only — the global lighting rig lives in lighting.config.js */
  lighting: {
    exhibitSpotIdleIntensity: 0.55,
    exhibitSpotFocusedIntensity: 2.2,
    exhibitSpotAngle: 0.54,
    exhibitSpotPenumbra: 0.78,
    exhibitSpotDistance: 8.0,
    exhibitSpotOffsetUp: 1.95,
    exhibitSpotOffsetOut: 1.5,
  },

  postprocessing: {
    aoRadius: 0.55,
    aoIntensity: 2.1,
    aoDistanceFalloff: 0.6,
    aoDenoiseRadius: 12,
    aoColor: '#2e241b',
    bloomThreshold: 1.15,
    bloomSmoothing: 0.08,
    bloomIntensity: 0.22,
    bloomRadius: 0.6,
    vignetteOffset: 0.36,
    vignetteDarkness: 0.3,
  },
};
