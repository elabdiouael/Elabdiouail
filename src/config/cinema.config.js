/**
 * The Project Cinema: foyer + auditorium (meters, y up). Room rectangles and wall
 * runs live in museum.config.js (zones `wingB` = foyer and `auditorium`).
 *
 *   z = -6.85  screen wall · stage · curtains
 *       -1.55  row 1 (floor)       aisle │ 5 seats │ aisle
 *       -0.10  row 2 (+0.2 m)
 *        1.35  row 3 (+0.4 m)
 *    2.2       divide wall: velvet light trap (west) + projection booth window
 *        7.85  foyer: five screens, programme board, cinema-history plinths
 */
export const CINEMA = {
  colors: {
    /** Emerald velvet, navy wool, walnut-black timber, brushed brass. */
    velvet: '#1c4338',
    curtain: '#17382f',
    carpet: '#2a2e38',
    fabric: '#3d4350',
    timber: '#2a1d15',
    /** Night sky behind the stars. */
    raft: '#111a33',
    brass: '#b08a52',
    trim: '#141416',
  },

  /** Hero screen on the north wall: 6.4 m wide, 16:9, black velvet masking. */
  screen: { x: 8, y: 2.62, w: 6.4, h: 3.6, standoff: 0.14, border: 0.1, depth: 0.06, gain: 1.25, playDistance: 16, focusDistance: 5.2, viewDistance: 4.2 },
  /** Low timber stage under the screen. */
  stage: { x: [4.95, 11.05], depth: 0.6, height: 0.26 },
  curtains: { width: 0.62, y: [0.02, 4.55], folds: 6, amplitude: 0.075, segments: 84, inset: 0.05 },
  /** Curtains drawn open on both sides of the foyer passage (light trap). */
  drape: { width: 0.24, folds: 3, amplitude: 0.05, segments: 36, standoff: 0.1 },

  /** Stepped seating platforms + the half step leading up to the last row. */
  tiers: {
    x: [5.78, 10.22],
    rows: [
      { z: [-0.85, 0.55], h: 0.2 },
      { z: [0.55, 2.05], h: 0.4 },
    ],
    step: { width: 0.36, h: 0.2, z: [0.75, 1.95] },
    /** Invisible ramp colliders beside the platforms so walking up never snags. */
    rampRun: 0.62,
  },

  /** Recliner rows, centered on the screen axis. */
  seats: {
    centerX: 8,
    perRow: 5,
    pitch: 0.86,
    rows: [
      { z: -1.55, y: 0 },
      { z: -0.1, y: 0.2 },
      { z: 1.35, y: 0.4 },
    ],
    /** Recliner dimensions (one seat, facing +Z before it is turned to the screen). */
    size: { width: 0.8, depth: 0.92, height: 1.08, seatHeight: 0.44, arm: 0.13, armHeight: 0.62, recline: 0.26 },
    collider: { halfDepth: 0.26, halfHeight: 0.5 },
    exitDistance: 0.62,
    cupGlow: { color: '#ffb871', intensity: 1.6 },
  },

  /** Sawtooth acoustic panels on both side walls, a warm LED grazing out of every gap. */
  panels: { from: -6.0, count: 6, pitch: 1.32, width: 1.16, y: [0.42, 3.95], proud: [0.05, 0.17] },
  /** Floating ceiling raft with a perimeter cove and fibre-optic stars on its underside. */
  raft: { x: [5.1, 10.9], z: [-5.4, 0.9], y: 4.62, thickness: 0.12, stars: { count: 420, size: 0.011, brightness: 1.6, color: '#dfe8ff', twinkle: 0.5, seed: 7 } },

  /** Projection booth window high in the divide wall + the beam it throws. */
  booth: { x: 8, y: 4.05, w: 0.56, h: 0.34, lensRadius: 0.07, lensColor: '#8f9bb8', lensGain: 6, beam: { opacity: 0.026, dustScale: 2.4, dustSpeed: 0.05, near: 0.05 } },

  /** Concealed 2700K strips: `intensity` = visible emissive, `bake` = W per meter in Cycles. */
  leds: {
    color: '#ffb670',
    thickness: 0.014,
    intensity: 3.4,
    bake: { panel: 9, raft: 16, tier: 2.2, stage: 6 },
  },

  /** Foyer: luminous ceiling panel, lit programme board beside the door. */
  foyer: {
    laylight: { x: [6.3, 9.7], z: [4.2, 6.0], drop: 0.035, frame: 0.05, bays: 4, rib: 0.014, color: '#ffe2bd', intensity: 1.5, bake: 60 },
    board: { wall: 'atriumEast', along: 6.85, side: 1, y: 1.72, w: 1.05, h: 1.45, depth: 0.05, frame: 0.03, canvas: [840, 1160], emissive: 1.15 },
    screen: { w: 2.0, h: 1.125 },
    /** Viewing distance of the guided tour in front of the foyer screens. */
    viewDistance: 2.7,
    /** Focus reach: short enough never to pick a foyer screen through the auditorium wall. */
    focusDistance: 4.6,
  },

  /** Rectangular emitter model used for un-baked objects (seats) lit by the film. */
  spill: { strength: 3.2, wrap: 0.3, ambient: 0.2, ambientColor: '#ffcf9f' },
  /** House lights while standing / seated, and seconds of the dimming ramp. */
  house: { standing: 1, seated: 0.22, lambda: 1.6 },
  /** The film's light on the room: overall gain, colour floor, soft flicker of previews. */
  filmLight: { gain: 2.6, minLevel: 0.1, lambda: 6, flicker: 0.1, saturation: 1.35 },
  /** Programme auto-advance while nobody is choosing (seconds per film; 0 = off). */
  autoAdvanceSeconds: 14,
};
