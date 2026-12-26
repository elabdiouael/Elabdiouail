/**
 * The walk between two worlds of the 2D portfolio: a row of steel frames along the way, stepping
 * stones under your feet, and a last frame through which the next world is already visible.
 *
 * `gates` are in the order of the chapters (gate 0 = from chapter 0 to chapter 1):
 *   shape = a file entry of components/voyage/crossing/outlines.js, twist = turn of the whole row (radians),
 *   bend = how far the way swings aside in the middle [x, y].
 */
export const CROSSING = {
  /** Where the row stands on the leg (distance from the stop it leaves), and how many frames it has. */
  first: 30,
  portal: 71,
  frames: 7,

  /** Half width and half height of a frame, on wide and on upright screens. */
  size: { wide: [4.4, 3.7], upright: [2.5, 3.9] },
  /** Bars around one frame (inner row; the outer row has as many), on computers and on phones. */
  bars: { count: 46, countTouch: 32, length: 1.2, depth: 0.34, size: 0.62, outer: 1.17, outerSize: 0.62 },

  /** Stones: columns and rows, their size, how far ahead of you they rise, and from how deep. */
  stones: { columns: 3, rows: 34, rowsTouch: 26, size: 1.15, width: 1.5, ahead: [36, 17], depth: 9 },

  /** Share of the crossing over which the frames gather; share of the open gate shown when a button hints at it. */
  gather: 0.3,
  hint: 0.5,
  hintDamp: 5,
  /** Frames give way as you come this near. */
  yield: 8,

  /** The walk: length of a step, height and sway of the head, how much wider the view gets on upright screens. */
  walk: { stride: 3.1, lift: 0.13, sway: 0.09, uprightFov: 13, yaw: 0.55 },

  gates: [
    { shape: 'arch', twist: 0, bend: [1.6, 0] },
    { shape: 'square', twist: Math.PI / 2, bend: [0, 0] },
    { shape: 'drop', twist: 0, bend: [-2.4, 0.6] },
    { shape: 'eye', twist: 0, bend: [0, 1.4] },
    { shape: 'octagon', twist: Math.PI / 2, bend: [0, 0] },
    { shape: 'hexagon', twist: -Math.PI / 3, bend: [1.2, 0] },
    { shape: 'portal', twist: 0, bend: [-1.8, 0] },
    { shape: 'square', twist: -Math.PI / 2, bend: [1.2, 0.5] },
    { shape: 'arch', twist: 0, bend: [2.2, 0] },
    { shape: 'circle', twist: Math.PI / 3, bend: [-1.4, 0.8] },
  ],

  /** Zelli walks this far ahead; `waits` = nearest point of the leg where it waits for you, `turned` = how far it looks away from you as it leads. */
  guide: { ahead: 6.4, waits: 22, low: 1.25, scale: 1.25, uprightScale: 1.05, leaves: 46, damp: 5, hop: 0.2, still: 0.7, turned: 1.25 },
};
