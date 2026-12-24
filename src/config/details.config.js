import { MUSEUM } from './museum.config';

/** Inner face of a wall whose axis runs at `at`, a hair in front of the plaster. */
const face = (at, side) => at + side * (MUSEUM.wallThickness / 2 + 0.004);

/** Small living details: the mint tea of the lounge, the lanterns of the nook, the courtyard's fountain and butterflies. */
export const DETAILS = {
  /** Moroccan tea service on the lounge table. Taking a lounge chair starts the pouring. */
  tea: {
    position: [0.03, 0.4, -5.3], rotY: -0.35, scale: 1.2,
    colors: { silver: '#efe9dd', gold: '#e0b25c', tea: '#a8671a', mint: '#3f8f3a', glasses: ['#7fd0b0', '#8fb4f0', '#f0a08a'] },
    tray: { radius: 0.2, height: 0.012 },
    pot: { x: -0.06 },
    glass: { radius: 0.025, base: 0.019, height: 0.075, full: 0.72, empty: 0.12 },
    /** [x, z] on the tray; the first one is filled in front of the visitor. */
    glasses: [[0.115, 0], [0.06, 0.12], [0.06, -0.12]],
    /** Seconds after sitting down, then of each move. The higher the pot, the better the foam. */
    pour: { delay: 1.1, lift: 1.3, flow: 2.8, back: 1.3, height: 0.23, tilt: 0.8, streamRadius: 0.0026 },
    steam: { width: 0.2, height: 0.36, opacity: 0.34, speed: 0.16 },
  },

  /** Pierced brass lanterns in the reading corner; the first one throws khatam stars on the walls. */
  lanterns: {
    items: [
      { position: [-10.98, 2.5, 7.2], scale: 1.25 },
      { position: [-10.45, 2.95, 7.4], scale: 0.72 },
      { position: [-10.7, 3.1, 6.75], scale: 0.85 },
    ],
    ceilingY: 3.8,
    colors: { brass: '#b8863f', flame: '#ffb35c' },
    flame: 1.6,
    stars: {
      color: '#ffc27a', count: 18, size: 0.24, softness: 0.028,
      /** Brightness by day and what the evening adds: with post-processing, and drawn directly (Lite). */
      composed: { day: 0.62, evening: 0.7 },
      direct: { day: 0.13, evening: 0.16 },
      /** Meters from the lantern where the stars start to fade, and where they are gone. */
      fade: [1.1, 2.25],
      /** Slow turn on its chain: radians, and seconds of one swing. */
      swing: 0.22, period: 14,
      /** Surfaces that catch the stars: center, size, and which way they face. */
      walls: [
        { center: [-10.3, 1.95, face(8, -1)], size: [3.36, 3.6], facing: '-z' },
        { center: [face(-12, 1), 1.95, 6.4], size: [3.16, 3.6], facing: '+x' },
        { center: [-9.8, 3.794, 6.4], size: [2.56, 3.16], facing: '-y' },
      ],
    },
  },

  /** The khessa in the pool: an octagon of zellige, a marble bowl, and rose petals. Lengths in meters above the pool. */
  fountain: {
    position: [1.5, -0.03, -9.2],
    /** Octagon: corner radius, wall top, width of the marble rim, water level. */
    basin: { radius: 0.56, wall: 0.36, rim: 0.1, rimHeight: 0.055, water: 0.375 },
    /** Scalloped bowl on its column. */
    bowl: { radius: 0.34, lip: 0.93, scallops: 12, depth: 0.05, water: 0.912 },
    colors: { marble: '#efe9dc', brass: '#c08c45', water: '#2f6f6c', petals: ['#c2324a', '#dd6a80', '#f0b3bd'] },
    tiles: { size: 512, cells: 4, grout: '#efe6d3', stars: ['#1e3a8a', '#047857', '#2f55b8', '#c79a58'], cross: '#f7f1e4', heart: '#f7f1e4' },
    /** Water falling from the lip into the basin, and the little crown on top. */
    streams: { count: 8, width: 0.034, reach: 0.085, speed: 1.9 },
    crown: { count: 6, width: 0.014, height: 0.1, reach: 0.15 },
    /** Brightness of the falling water by day and at night. */
    light: { day: 1.15, night: 0.34 },
    petals: { count: 16, size: 0.024, drift: 0.05 },
    ripple: { tile: 1.4, speed: [0.05, 0.035], normalScale: 0.32 },
  },

  /** Butterflies between the bamboo and the pool; asleep at night. */
  butterflies: {
    wing: 0.13,
    items: [
      { color: '#3f66d8', center: [-1.3, 1.2, -8.2], reach: [1.7, 0.45, 0.9] },
      { color: '#e8893a', center: [1.4, 1.05, -8.5], reach: [1.5, 0.4, 1.1] },
      { color: '#23a57c', center: [2.6, 1.55, -9.8], reach: [1.2, 0.5, 0.9] },
      { color: '#f2c75a', center: [-2.7, 0.95, -9.9], reach: [1.1, 0.35, 0.8] },
      { color: '#5b86ea', center: [0.3, 1.7, -10.4], reach: [1.9, 0.4, 0.7] },
    ],
    speed: 0.34, flap: 15,
    /** Mood glow at which they are gone. */
    bedtime: 0.8,
  },
};
