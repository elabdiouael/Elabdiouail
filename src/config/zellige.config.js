/**
 * The khatam (eight-pointed star and cross) mosaic: the wall Zelli lays on the loading
 * page, and the medallion set into the atrium floor. Same tiles, same colours.
 */
export const ZELLIGE = {
  colors: {
    grout: '#ddd3c0',
    ivory: '#f5efe3',
    blue: '#1e3a8a',
    emerald: '#047857',
    brass: '#c1934a',
    sky: '#7f9fd0',
  },
  /** Star colours from the center outwards, one per ring, repeated. */
  rings: ['brass', 'blue', 'blue', 'emerald', 'sky', 'blue', 'emerald', 'brass', 'emerald', 'blue'],
  /** Tile size inside its cell: the rest is the joint. */
  fill: 0.94,

  wall: {
    /** Cell size in CSS px: viewport width / `columns`, within [min, max]. */
    columns: 24, minCell: 40, maxCell: 68,
    maxPixelRatio: 1.5,
    /** Hand-made glaze: number of shades per colour and how far they differ. */
    shades: 4, shadeSpread: 0.1,
    engraving: 'rgba(120, 98, 62, 0.2)',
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
    center: [0, 5.75], radius: 1.55, cell: 0.2,
    /** Meters: grout bed and tiles above the stone, brass rim width. */
    bed: 0.003, height: 0.007, rim: 0.035, rimSegments: 64,
    colors: { grout: '#8d8471', ivory: '#d9d0bf', blue: '#1c3580', emerald: '#04694c', brass: '#c1934a', sky: '#5f82ba', unglazed: '#a89c86' },
    rings: ['brass', 'blue', 'emerald', 'blue', 'sky', 'emerald', 'blue', 'blue', 'emerald', 'blue'],
    shadeSpread: 0.22, roughness: 0.24, envMapIntensity: 1,
    gold: { color: '#f2bd55', roughness: 0.22, metalness: 0.55 },
    /** One star per stop of the visit, on this ring (in cells). It turns gold once seen. */
    journeyRing: 5.6,
    ripple: {
      /** Waves alive at once, their speed (m/s), width (m), fading (1/s) and tilt of the glaze. */
      slots: 6, speed: 1.5, width: 0.17, decay: 1.5, tilt: 7,
      /** Height in meters: a footstep, a star turning gold, the last star. */
      step: 0.007, star: 0.02, finale: 0.05,
      /** Finale: waves in a row, seconds apart. */
      finaleWaves: 4, finaleGap: 0.55,
      goldSeconds: 1.2,
    },
  },
};
