/**
 * Museum floorplan in real-world meters (y up, -Z = north).
 *
 *            courtyard (z < -12)
 *   ┌──────────┬──── glazing ───┬──────────┐ z = -12
 *   │  Wing A  │     Lounge     │  Wing B  │
 *   │  (CV &   ├──── opening ───┤ (project │ z = 0
 *   │  career) │     Atrium     │  cinema) │
 *   └──────────┴─── entrance ───┴──────────┘ z = +12
 *  x = -18   -6                 6         18
 */
const T = 0.3;
const WING_H = 4.8;
const ATRIUM_H = 7.2;
const DOOR_H = 3.6;

export const MUSEUM = {
  wallThickness: T,
  wingHeight: WING_H,
  atriumHeight: ATRIUM_H,
  /** Shadow-gap reveal at the foot of every wall (replaces a raw box/floor junction). */
  reveal: { height: 0.06, depth: 0.018 },
  ceilingThickness: 0.3,

  bounds: { minX: -18, maxX: 18, minZ: -12, maxZ: 12 },

  /** Walkable rectangles (used for tour/inspect exit clamping). */
  zones: {
    atrium: { x: [-6, 6], z: [0, 12], h: ATRIUM_H },
    lounge: { x: [-6, 6], z: [-12, 0], h: WING_H },
    wingA: { x: [-18, -6], z: [-12, 12], h: WING_H },
    wingB: { x: [6, 18], z: [-12, 12], h: WING_H },
  },

  /**
   * Wall runs. axis 'z' = wall runs along Z at x = `at`; axis 'x' = along X at z = `at`.
   * `openings` are [from, to] along the run with a lintel at `top`.
   * `finish` is one surface for both faces, or { pos, neg } for the faces looking
   * toward +axis / -axis (e.g. concrete in the atrium, plaster in the wing).
   */
  walls: [
    { id: 'west', axis: 'z', at: -18, from: -12, to: 12, h: WING_H, finish: 'plaster' },
    { id: 'east', axis: 'z', at: 18, from: -12, to: 12, h: WING_H, finish: 'concrete' },
    { id: 'northA', axis: 'x', at: -12, from: -18, to: -6, h: WING_H, finish: 'plaster' },
    { id: 'northB', axis: 'x', at: -12, from: 6, to: 18, h: WING_H, finish: 'concrete' },
    { id: 'southA', axis: 'x', at: 12, from: -18, to: -6, h: WING_H, finish: 'plaster' },
    { id: 'southB', axis: 'x', at: 12, from: 6, to: 18, h: WING_H, finish: 'plaster' },
    {
      id: 'southAtrium', axis: 'x', at: 12, from: -6, to: 6, h: ATRIUM_H, finish: 'concrete',
      openings: [{ from: -2.2, to: 2.2, top: 3.4, glazed: true }],
    },
    {
      id: 'atriumWest', axis: 'z', at: -6, from: 0, to: 12, h: ATRIUM_H, finish: { pos: 'concrete', neg: 'plaster' },
      openings: [{ from: 4, to: 8, top: DOOR_H }],
    },
    {
      id: 'atriumEast', axis: 'z', at: 6, from: 0, to: 12, h: ATRIUM_H, finish: { pos: 'plaster', neg: 'concrete' },
      openings: [{ from: 4, to: 8, top: DOOR_H }],
    },
    {
      id: 'loungeWest', axis: 'z', at: -6, from: -12, to: 0, h: WING_H, finish: 'plaster',
      openings: [{ from: -8, to: -4, top: DOOR_H }],
    },
    {
      id: 'loungeEast', axis: 'z', at: 6, from: -12, to: 0, h: WING_H, finish: 'plaster',
      openings: [{ from: -8, to: -4, top: DOOR_H }],
    },
    {
      id: 'atriumNorth', axis: 'x', at: 0, from: -6, to: 6, h: ATRIUM_H, finish: { pos: 'concrete', neg: 'plaster' },
      openings: [{ from: -3, to: 3, top: 3.9 }],
    },
  ],

  /** Floor-to-ceiling glazing of the lounge, overlooking the courtyard. */
  glazing: { z: -12, from: -6, to: 6, h: WING_H, mullionSpacing: 2, mullion: 0.07, frameDepth: 0.14 },

  /** Glazed entrance doors in the south atrium wall. */
  entranceGlazing: { z: 12, from: -2.2, to: 2.2, h: 3.4, mullionSpacing: 2.2, mullion: 0.06, frameDepth: 0.12 },

  /** Paved forecourt seen through the entrance glass. */
  forecourt: { x: [-16, 16], z: [12.15, 32], groundY: -0.08 },

  /** Recessed atrium skylight (opening in the atrium ceiling slab). */
  skylight: { x: [-3, 3], z: [3, 9], wellDepth: 0.9 },

  /** Oak acoustic slat ceiling soffit floating under the lounge slab. */
  loungeSoffit: { x: [-5.4, 5.4], z: [-11.4, -0.6], drop: 0.35, slat: 0.05, gap: 0.07, depth: 0.12 },

  courtyard: {
    x: [-16, 16],
    z: [-26, -12.15],
    groundY: -0.08,
    wallZ: -26,
    wallHeight: 3.6,
    oliveTrees: [
      { pos: [-7.5, -18.5], scale: 1.15 },
      { pos: [0.8, -21.5], scale: 1.3 },
      { pos: [8.2, -17.8], scale: 1.05 },
    ],
    shrubSpacing: 3.2,
    shrubHeights: [1.4, 2.0],
  },
};
