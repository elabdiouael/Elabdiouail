/**
 * The khatam (eight-pointed star and cross) mosaic: the wall Zelli lays on the loading
 * page, and the medallion set into the atrium floor. Both are light: chalk and ivory
 * tiles, with a few rings of pale glaze. `rings` = star colours from the center
 * outwards, one per ring, repeated.
 */
export const ZELLIGE = {
  /** Tile size inside its cell: the rest is the joint. */
  fill: 0.95,

  wall: {
    colors: { grout: '#ece5d8', ivory: '#fbf8f1', chalk: '#f3ede1', sky: '#c3d1ea', blue: '#92a8d8', sage: '#c2dccf', emerald: '#93c5b0', brass: '#e5cf9f' },
    rings: ['brass', 'chalk', 'sky', 'chalk', 'sage', 'chalk', 'blue', 'chalk', 'brass', 'chalk', 'emerald', 'chalk'],
    /** Cell size in CSS px: viewport width / `columns`, within [min, max]. */
    columns: 17, minCell: 52, maxCell: 92,
    maxPixelRatio: 1.5,
    /** Hand-made glaze: number of shades per colour and how far they differ. */
    shades: 3, shadeSpread: 0.05,
    engraving: 'rgba(120, 98, 62, 0.14)',
    /** Seconds a tile takes to settle, and how fast the wall catches up with the real progress. */
    settleSeconds: 0.32, followRate: 3.2,
    /** How quickly the robot glides to the tile being laid. */
    robotRate: 7,
    /** The two leaves sliding open (ms); keep in step with ZelligeDoors.module.css. */
    openMs: 1150,
  },

  /** Medallion inlaid in the atrium floor, right under the arriving visitor. */
  floor: {
    zone: 'atrium', host: 'shell_floor_atrium',
    center: [0, 5.75], radius: 1.45, cell: 0.2,
    /** Meters: grout bed and tiles above the stone, brass rim width. */
    bed: 0.002, height: 0.005, rim: 0.02, rimSegments: 64,
    colors: { grout: '#d2c6ae', ivory: '#f7efdf', chalk: '#ebe0cb', sky: '#a9bfe0', blue: '#5a78bd', sage: '#a9cbb9', brass: '#cfa765', unglazed: '#d0c0a2' },
    rings: ['brass', 'chalk', 'blue', 'chalk', 'sky', 'chalk', 'sage', 'chalk'],
    shadeSpread: 0.1, roughness: 0.24, envMapIntensity: 1,
    gold: { color: '#f2bd55', roughness: 0.22, metalness: 0.55 },
    /** One star per stop of the visit, on this ring (in cells). It turns gold once seen. */
    journeyRing: 5.6,
    ripple: {
      /** Waves alive at once, their speed (m/s), width (m), fading (1/s) and tilt of the glaze. */
      slots: 4, speed: 1.5, width: 0.17, decay: 1.5, tilt: 7,
      /** Height in meters: a footstep, a star turning gold, the last star. */
      step: 0.007, star: 0.02, finale: 0.05,
      /** Finale: waves in a row, seconds apart. */
      finaleWaves: 4, finaleGap: 0.55,
      goldSeconds: 1.2,
    },
  },
};
