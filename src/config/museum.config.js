/**
 * Compact boutique museum floorplan in real-world meters (y up, -Z = north).
 *
 *              zen courtyard (z < -7)
 *   ┌────────┬──── glazing ────┬────────┐ z = -7
 *   │ Wing A │     Lounge      │ audito-│
 *   │ CV &   ├──── door ───────┤  rium  │ z = 0
 *   │ career │                 ├curtain─┤ z = +2.2
 *   │        door   Atrium   door foyer │
 *   └────────┴─ slat feature ──┴────────┘ z = +8
 *  x = -12   -4                4        12
 */
const T = 0.3;
const WING_H = 3.8;
const ATRIUM_H = 4.4;
/** Project Cinema: a low foyer (compression) opening onto a tall auditorium (release). */
const FOYER_H = 3.4;
const HALL_H = 5.2;
const HALL_SPLIT = 2.2;

/** Automatic sliding doors: clear opening `width` centered at `center` along the wall run. */
const DOOR = { height: 2.7, frame: 0.05 };
const doorOpening = (center, width) => ({
  from: center - width / 2 - DOOR.frame,
  to: center + width / 2 + DOOR.frame,
  top: DOOR.height + DOOR.frame,
});

export const MUSEUM = {
  wallThickness: T,
  wingHeight: WING_H,
  atriumHeight: ATRIUM_H,
  /** Shadow-gap reveal at the foot of every wall (replaces a raw box/floor junction). */
  reveal: { height: 0.06, depth: 0.018 },
  ceilingThickness: 0.3,

  bounds: { minX: -12, maxX: 12, minZ: -7, maxZ: 8 },

  /** Walkable rectangles; `ceiling` / `floor` pick the finishes of each zone. */
  zones: {
    atrium: { x: [-4, 4], z: [0, 8], h: ATRIUM_H, ceiling: 'light', floor: 'stone' },
    lounge: { x: [-4, 4], z: [-7, 0], h: WING_H, ceiling: 'light', floor: 'stone' },
    wingA: { x: [-12, -4], z: [-7, 8], h: WING_H, ceiling: 'light', floor: 'parquet' },
    wingB: { x: [4, 12], z: [HALL_SPLIT, 8], h: FOYER_H, ceiling: 'dark', floor: 'carpet' },
    auditorium: { x: [4, 12], z: [-7, HALL_SPLIT], h: HALL_H, ceiling: 'dark', floor: 'carpet' },
  },
  /** Zones that belong to the Project Cinema (dark finishes, screen-lit bake). */
  cinemaZones: ['wingB', 'auditorium'],

  door: DOOR,
  /** Room portal culling: doorway box half-depth, line-of-sight sample grid [along, up], and frames to keep all rooms visible after (re)baking shadows. */
  culling: { portalDepth: 0.4, holdFrames: 4, samples: [5, 3] },
  /**
   * Recessed brushed-brass guide inlays (twin lines, 2 mm proud): a spine along z
   * from door to door across the atrium, plus a spur from the reception desk to the spine.
   */
  inlays: {
    width: 0.012, gap: 0.05, height: 0.002, color: '#b8935a',
    runs: [
      { axis: 'x', at: 4.9, from: -3.85, to: 3.85 },
      { axis: 'z', at: 0, from: 3.85, to: 4.9 },
    ],
  },
  /** Proximity-triggered double sliding glass doors (leaves ride on the `side` face). */
  doors: [
    { id: 'door-wing-a', wall: 'atriumWest', center: 4.9, width: 1.8, side: 1 },
    { id: 'door-wing-b', wall: 'atriumEast', center: 4.9, width: 1.8, side: -1 },
    { id: 'door-lounge', wall: 'atriumNorth', center: 0, width: 2.2, side: 1 },
  ],
  /** Doorways without leaves (velvet-draped light trap between foyer and auditorium). */
  passages: [{ id: 'cinema-curtain', wall: 'cinemaDivide', center: 5.0, width: 1.3, top: 2.55 }],

  /**
   * Wall runs. axis 'z' = wall runs along Z at x = `at`; axis 'x' = along X at z = `at`.
   * `finish` is one surface for both faces, or { pos, neg } for the faces looking
   * toward +axis / -axis. Finishes: plaster (matte white), concrete (cast against boards), earth (rammed layers),
   * charcoal (deep ink plaster for the cinema), none (never seen: no geometry,
   * no lightmap texels).
   */
  walls: [
    { id: 'west', axis: 'z', at: -12, from: -7, to: 8, h: WING_H, finish: 'none' }, // behind the career wall (career.config.js)
    { id: 'east', axis: 'z', at: 12, from: -7, to: 8, h: HALL_H, finish: { pos: 'none', neg: 'charcoal' } },
    { id: 'northA', axis: 'x', at: -7, from: -12, to: -4, h: WING_H, finish: { pos: 'plaster', neg: 'none' } },
    { id: 'northB', axis: 'x', at: -7, from: 4, to: 12, h: HALL_H, finish: { pos: 'charcoal', neg: 'none' } },
    { id: 'southA', axis: 'x', at: 8, from: -12, to: -4, h: WING_H, finish: { pos: 'none', neg: 'plaster' } },
    { id: 'southB', axis: 'x', at: 8, from: 4, to: 12, h: HALL_H, finish: { pos: 'none', neg: 'charcoal' } },
    { id: 'southAtrium', axis: 'x', at: 8, from: -4, to: 4, h: ATRIUM_H, finish: { pos: 'none', neg: 'concrete' } },
    {
      id: 'atriumWest', axis: 'z', at: -4, from: 0, to: 8, h: ATRIUM_H, finish: { pos: 'concrete', neg: 'plaster' },
      openings: [doorOpening(4.9, 1.8)],
    },
    {
      id: 'atriumEast', axis: 'z', at: 4, from: 0, to: 8, h: HALL_H, finish: { pos: 'charcoal', neg: 'concrete' },
      openings: [doorOpening(4.9, 1.8)],
    },
    { id: 'loungeWest', axis: 'z', at: -4, from: -7, to: 0, h: WING_H, finish: 'plaster' },
    { id: 'loungeEast', axis: 'z', at: 4, from: -7, to: 0, h: HALL_H, finish: { pos: 'charcoal', neg: 'plaster' } },
    {
      id: 'atriumNorth', axis: 'x', at: 0, from: -4, to: 4, h: ATRIUM_H, finish: { pos: 'earth', neg: 'plaster' },
      openings: [doorOpening(0, 2.2)],
    },
    {
      id: 'cinemaDivide', axis: 'x', at: HALL_SPLIT, from: 4, to: 12, h: HALL_H, finish: 'charcoal',
      openings: [{ from: 4.35, to: 5.65, top: 2.55 }],
    },
  ],

  /** Floor-to-ceiling glazing of the lounge, overlooking the zen courtyard. */
  glazing: { z: -7, from: -4, to: 4, h: WING_H, mullionSpacing: 2, mullion: 0.06, frameDepth: 0.12 },

  /**
   * Recessed skylights: a rectangle cut in the zone's ceiling with a deep plaster
   * well. `baffles` = louver fins across the well (`along` = axis they repeat on)
   * that stripe the sun pool below.
   * - atrium: offset so the sun pool lands on the reception desk;
   * - wingA: a slot of daylight grazing the whole career wall.
   */
  skylights: [
    { zone: 'atrium', x: [-2.6, 1.4], z: [3.4, 6.6], wellDepth: 0.6, baffles: { along: 'x', pitch: 0.32, depth: 0.34, thickness: 0.025 } },
    { zone: 'wingA', x: [-11.25, -10.5], z: [-6.4, 7.4], wellDepth: 0.75, baffles: { along: 'z', pitch: 0.92, depth: 0.42, thickness: 0.05 } },
  ],

  /** Ceiling perimeter shadow gaps + linear ventilation slots (center x/z, length, axis). */
  ceilingDetail: {
    gap: { width: 0.05, depth: 0.006, color: '#191715' },
    /** Linear diffusers (none by default: at a distance they read as stray sticks). */
    vents: [],
    vent: { width: 0.08, color: '#4b4742', frame: '#d8d2c8' },
  },

  /** Oak acoustic slat ceiling soffit floating under the lounge slab. */
  loungeSoffit: { x: [-3.5, 3.5], z: [-6.5, -0.5], drop: 0.28, slat: 0.045, gap: 0.065, depth: 0.1 },

  /** Backlit oak slat feature wall on the atrium's south wall (replaces the old entrance void). */
  featureWall: { w: 6.4, h: 3.5, standoff: 0.12, slat: 0.05, gap: 0.05, depth: 0.06 },

  /** Tight zen courtyard behind the lounge glazing. */
  courtyard: {
    x: [-7.6, 7.6],
    z: [-12.6, -7.15],
    groundY: -0.06,
    wallHeight: 3.4,
    /** Shallow mirror reflecting pool right outside the glazing. */
    water: { x: [-4.3, 4.3], z: [-9.85, -7.35], y: -0.03 },
    fence: { z: -12.25, y: [0.25, 3.05], slat: 0.09, gap: 0.035, depth: 0.04 },
    steppingStones: [
      [0.75, -10.55, 0.15], [1.35, -11.35, -0.1],
    ],
    /** Thick beveled limestone slabs floating just above the pool: [x, z, rotY]. */
    poolSlabs: [
      [-0.95, -7.95, 0.06], [-0.4, -8.75, -0.08], [0.2, -9.55, 0.05],
    ],
    /** Scanned rocks & boulders on the gravel: [slot, x, z, height, rotY]. */
    rocks: [
      ['boulder', -5.4, -9.0, 0.55, 0.4],
      ['rockMoss', -3.4, -10.5, 0.35, 1.2],
      ['boulder', 4.9, -10.9, 0.45, 2.1],
      ['rockMoss', 2.6, -10.2, 0.3, 0.3],
    ],
    /** Sculptural feature tree in a dark stone planter, with a warm uplight. */
    featureTree: { slot: 'plantBushy', pos: [-1.9, -11.0], height: 2.7, rotY: 0.8, planter: 'stone' },
    bamboo: [
      { center: [-5.6, -11.3], count: 9, radius: 0.85 },
      { center: [-2.6, -11.7], count: 6, radius: 0.6 },
      { center: [3.4, -11.5], count: 8, radius: 0.75 },
      { center: [6.2, -10.4], count: 6, radius: 0.6 },
    ],
    ferns: [[-3.6, -10.2], [2.0, -11.9], [5.0, -9.4], [-6.4, -9.2]],
    /** Slatted cedar pergola off the lounge glazing (striped sun shadows on the gravel). */
    pergola: { x: [-4.3, 4.3], z: [-10.2, -7.2], y: 3.25, beam: [0.09, 0.2], slat: [0.05, 0.11], slatPitch: 0.3, posts: [[-4.3, -10.2], [4.3, -10.2]] },
    /** Layered tree crowns rising behind the cedar screen (no flat void above the fence). */
    crowns: { count: 16, z: [-13.6, -15.8], y: [3.7, 5.4], radius: [0.9, 1.7], x: [-8.5, 8.5] },
  },
};
