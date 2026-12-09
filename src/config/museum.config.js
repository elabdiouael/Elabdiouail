/**
 * Compact boutique museum floorplan in real-world meters (y up, -Z = north).
 *
 *              zen courtyard (z < -7)
 *   ┌────────┬──── glazing ────┬────────┐ z = -7
 *   │ Wing A │     Lounge      │ Wing B │
 *   │ CV &   ├──── door ───────┤ project│ z = 0
 *   │ career door   Atrium   door cinema│
 *   └────────┴─ slat feature ──┴────────┘ z = +8
 *  x = -12   -4                4        12
 */
const T = 0.3;
const WING_H = 3.8;
const ATRIUM_H = 4.4;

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

  /** Walkable rectangles; `ceiling` picks the ceiling finish of each zone. */
  zones: {
    atrium: { x: [-4, 4], z: [0, 8], h: ATRIUM_H, ceiling: 'light' },
    lounge: { x: [-4, 4], z: [-7, 0], h: WING_H, ceiling: 'light' },
    wingA: { x: [-12, -4], z: [-7, 8], h: WING_H, ceiling: 'light' },
    wingB: { x: [4, 12], z: [-7, 8], h: WING_H, ceiling: 'dark' },
  },

  door: DOOR,
  /**
   * Recessed brushed-brass guide inlays (twin lines, 2 mm proud): a spine along z
   * through both wing doors, plus a spur from the reception desk to the spine.
   */
  inlays: {
    width: 0.012, gap: 0.05, height: 0.002, color: '#b8935a',
    runs: [
      { axis: 'x', at: 4.9, from: -10.6, to: 8.3 },
      { axis: 'z', at: 0, from: 3.85, to: 4.9 },
    ],
  },
  /** Proximity-triggered double sliding glass doors (leaves ride on the `side` face). */
  doors: [
    { id: 'door-wing-a', wall: 'atriumWest', center: 4.9, width: 1.8, side: 1 },
    { id: 'door-wing-b', wall: 'atriumEast', center: 4.9, width: 1.8, side: -1 },
    { id: 'door-lounge', wall: 'atriumNorth', center: 0, width: 2.2, side: 1 },
  ],

  /**
   * Wall runs. axis 'z' = wall runs along Z at x = `at`; axis 'x' = along X at z = `at`.
   * `finish` is one surface for both faces, or { pos, neg } for the faces looking
   * toward +axis / -axis. Finishes: plaster (matte white), concrete (warm sand),
   * charcoal (deep warm plaster for the cinema).
   */
  walls: [
    { id: 'west', axis: 'z', at: -12, from: -7, to: 8, h: WING_H, finish: 'plaster' },
    { id: 'east', axis: 'z', at: 12, from: -7, to: 8, h: WING_H, finish: 'charcoal' },
    { id: 'northA', axis: 'x', at: -7, from: -12, to: -4, h: WING_H, finish: 'plaster' },
    { id: 'northB', axis: 'x', at: -7, from: 4, to: 12, h: WING_H, finish: 'charcoal' },
    { id: 'southA', axis: 'x', at: 8, from: -12, to: -4, h: WING_H, finish: 'plaster' },
    { id: 'southB', axis: 'x', at: 8, from: 4, to: 12, h: WING_H, finish: 'charcoal' },
    { id: 'southAtrium', axis: 'x', at: 8, from: -4, to: 4, h: ATRIUM_H, finish: 'concrete' },
    {
      id: 'atriumWest', axis: 'z', at: -4, from: 0, to: 8, h: ATRIUM_H, finish: { pos: 'concrete', neg: 'plaster' },
      openings: [doorOpening(4.9, 1.8)],
    },
    {
      id: 'atriumEast', axis: 'z', at: 4, from: 0, to: 8, h: ATRIUM_H, finish: { pos: 'charcoal', neg: 'concrete' },
      openings: [doorOpening(4.9, 1.8)],
    },
    { id: 'loungeWest', axis: 'z', at: -4, from: -7, to: 0, h: WING_H, finish: 'plaster' },
    { id: 'loungeEast', axis: 'z', at: 4, from: -7, to: 0, h: WING_H, finish: { pos: 'charcoal', neg: 'plaster' } },
    {
      id: 'atriumNorth', axis: 'x', at: 0, from: -4, to: 4, h: ATRIUM_H, finish: { pos: 'concrete', neg: 'plaster' },
      openings: [doorOpening(0, 2.2)],
    },
  ],

  /** Floor-to-ceiling glazing of the lounge, overlooking the zen courtyard. */
  glazing: { z: -7, from: -4, to: 4, h: WING_H, mullionSpacing: 2, mullion: 0.06, frameDepth: 0.12 },

  /** Recessed atrium skylight, offset so the sun pool lands on the reception desk. */
  /** Recessed atrium skylight; `baffles` = vertical louver fins striping the sun pool. */
  skylight: { x: [-2.6, 1.4], z: [3.4, 6.6], wellDepth: 0.6, baffles: { pitch: 0.32, depth: 0.34, thickness: 0.025 } },

  /** Ceiling perimeter shadow gaps + linear ventilation slots (center x/z, length, axis). */
  ceilingDetail: {
    gap: { width: 0.05, depth: 0.006, color: '#191715' },
    vents: [
      { zone: 'wingA', x: -8, z: -3.2, length: 1.6, axis: 'z' },
      { zone: 'wingA', x: -8, z: 3.6, length: 1.6, axis: 'z' },
      { zone: 'wingB', x: 8, z: -3.2, length: 1.6, axis: 'z' },
      { zone: 'wingB', x: 8, z: 3.6, length: 1.6, axis: 'z' },
      { zone: 'atrium', x: 2.9, z: 1.6, length: 1.4, axis: 'z' },
      { zone: 'atrium', x: -3.0, z: 6.4, length: 1.4, axis: 'z' },
    ],
    vent: { width: 0.07, color: '#141312', frame: '#8f8a82' },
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
    water: { x: [-4.3, 4.3], z: [-8.25, -7.35], y: -0.03 },
    fence: { z: -12.25, y: [0.25, 3.05], slat: 0.09, gap: 0.035, depth: 0.04 },
    steppingStones: [
      [-1.2, -8.7, 0.1], [-0.6, -9.5, -0.2], [0.2, -10.3, 0.15], [0.9, -11.1, -0.1],
    ],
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
