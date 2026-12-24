/**
 * The voyage behind the 2D portfolio: one world per chapter (same order and ids as
 * PORTFOLIO2D_CONFIG.sections), the flight between them, the stars and the picture budget.
 *
 * A world: `sky` = [deep, mid, light] of the space around it, `accent` = colour of links and
 * highlights while it is on screen, `sun` = where its light comes from, `bodies` = its planets.
 * A body: `surface` = a file of components/voyage/surfaces, `colors` = its four colours,
 * `place` / `portrait` = [x, y, z, radius] seen from the stop, `spin` = radians per second,
 * `air` = [colour, strength], `ring` = tiles in orbit (inner and outer radius, in radii).
 */
export const VOYAGE = {
  /** Distance flown from one world to the next. */
  leg: 90,
  /** At the end of the last page the ship goes down toward home, by this much. */
  landing: 5.5,
  /** While a chapter is read, the ship drifts: [aside, down, back], and its world turns this much more (radians). */
  drift: { wide: [0.5, 0.5, 0], upright: [-0.9, -1.5, 1.4], turn: 1.7, dim: 0.62 },
  /** How far out the very first approach begins. */
  approach: 150,
  /** Clearance kept when walking past a world, in radii. */
  clearance: 1.35,

  /** `follow` = how eagerly the ship follows the scroll, `ease` = how gently a crossing starts and ends (0 = evenly). */
  camera: { follow: 5, ease: 0.45, fov: 40, near: 0.1, far: 400, parallax: 0.5, damp: 2.2, bank: 0.05, warpFov: 16, warpAt: 90, shake: 0.16 },

  stars: { count: 1200, countTouch: 600, box: [90, 60, 130], size: 1.25, stretch: 0.075, damp: 6, colors: ['#ffffff', '#cfe0ff', '#ffe2b8'] },

  /** Tiles in orbit around a world; they are also what flies away when it breaks apart. `clear` = across a wide screen (-1..1), they fade out here to leave the words alone. */
  tiles: { count: 420, countTouch: 220, size: 0.12, burst: 3.4, clear: [-0.1, 0.35] },

  touch: { damp: 7, radius: 0.34, waveSpeed: 1.5, waveSeconds: 3 },
  chaosDamp: 3.4,
  /** With less motion asked for: seconds to fade out of one world, and into the next. */
  stillFade: 0.35,

  /** Resolution steps: the stage starts on the first the screen allows and steps down until it is smooth; if no step made the frames shorter than `worthIt` of what they were (a phone saving battery draws 30 a second whatever we do), it goes back to the first. */
  budget: { dpr: [1.5, 1.25, 1, 0.8, 0.6], startTouch: 1.5, slowMs: 21, frames: 40, worthIt: 0.88 },

  worlds: {
    atrium: {
      sky: ['#070c26', '#1c2f86', '#f2b765'], accent: '#ffc46b', sun: [-0.62, 0.62, 0.48],
      bodies: [{ surface: 'zellige', cells: 1500, colors: ['#1d3fb0', '#0d8a5f', '#f0a93a', '#f2ede0'], place: [9.8, -3.2, -17, 8.6], portrait: [1.6, 4.9, -17, 4.3], spin: 0.028, air: ['#8fb0ff', 1], ring: [1.22, 1.5], tilt: [0.42, 0, -0.32] }],
    },
    kyntus: {
      sky: ['#03181f', '#0c5560', '#ffcf6b'], accent: '#ffd27a', sun: [0.7, 0.5, 0.3],
      bodies: [{ surface: 'ledger', colors: ['#06323a', '#ffd27a', '#39d6a4', '#ff5d5d'], place: [3.6, 3.4, -19, 5.4], portrait: [0.6, 4.7, -17, 3.6], spin: 0.02, air: ['#5fe0d0', 0.8], ring: [1.3, 1.9], tilt: [0.2, 0, 0.5] }],
    },
    kqualite: {
      sky: ['#190c22', '#63264a', '#ffa066'], accent: '#ffab73', sun: [-0.7, 0.4, 0.5],
      bodies: [{ surface: 'bands', colors: ['#7c2c46', '#e8875a', '#ffd9a0', '#401a3a'], place: [3.8, 3.6, -20, 4.6], portrait: [0.2, 4.8, -18, 2.9], spin: 0.05, air: ['#ffb38a', 0.8], ring: [1.45, 2.15], dial: true, tilt: [0.36, 0, -0.42] }],
    },
    diagblood: {
      sky: ['#17040e', '#671026', '#ff8f7d'], accent: '#ff8f84', sun: [0.55, 0.6, 0.5],
      bodies: [{ surface: 'blood', colors: ['#5a0616', '#c5122e', '#ff6a5e', '#ffd8cf'], place: [3.4, 3.4, -19, 5.2], portrait: [0.4, 4.8, -17, 3.6], spin: 0.03, air: ['#ff5a5a', 1.1], ring: [1.2, 1.34], tilt: [0.1, 0, 0.2] }],
    },
    safevision: {
      sky: ['#031a17', '#0f5e4c', '#cdf5c2'], accent: '#a5edbd', sun: [-0.5, 0.7, 0.6],
      bodies: [{ surface: 'eye', colors: ['#dfe9e0', '#f2a63a', '#0a7a5a', '#06120f'], place: [3.6, 3.2, -19, 5], portrait: [0, 4.8, -17, 3.5], spin: 0, air: ['#9ff0c8', 0.9], ring: [1.25, 1.55], tilt: [1.35, 0, 0.2] }],
    },
    level: {
      sky: ['#1c0a08', '#8a3514', '#ffc65a'], accent: '#ffc65a', sun: [0, 0, 1],
      bodies: [{ surface: 'star', colors: ['#ffcf5c', '#ff8a2a', '#d8401c', '#fff3cf'], place: [9.6, 7, -22, 4], portrait: [1.6, 5.4, -18, 2.6], spin: 0.03, air: ['#ff9a3c', 2.6], ring: [1.35, 1.8], tilt: [0.5, 0, 0.35] }],
    },
    lab: {
      sky: ['#0b1018', '#37475f', '#dbe5f5'], accent: '#d5e2f7', sun: [-0.85, 0.35, 0.25],
      bodies: [{ surface: 'moon', colors: ['#8d97a8', '#c9d1dc', '#5c6678', '#f3f6fb'], place: [8.2, 4, -21, 4.8], portrait: [1.6, 5.2, -18, 2.8], spin: 0.02, air: ['#c8d6f0', 0.25], ring: [1.4, 1.9], tilt: [0.3, 0, 0.3] }],
    },
    timeline: {
      sky: ['#170b26', '#7a2c55', '#ffb067'], accent: '#ffbc7d', sun: [0.75, 0.42, -0.1],
      bodies: [
        { surface: 'dunes', colors: ['#c8692e', '#f0a85a', '#6e2a35', '#ffe0ad'], place: [0, -21.5, -24, 19], portrait: [0, -14.4, -22, 12], spin: 0.012, air: ['#ffa066', 1.2] },
        { surface: 'moon', colors: ['#b98ba0', '#f0d4cf', '#7a5068', '#ffffff'], place: [8.4, 5.6, -26, 1.2], portrait: [1.7, 6, -22, 0.7], spin: 0.05, air: ['#ffd0c0', 0.3] },
      ],
    },
    exhibits: {
      sky: ['#060f20', '#1e4480', '#9accff'], accent: '#a3d0ff', sun: [-0.6, 0.55, 0.5],
      bodies: [{ surface: 'archive', colors: ['#10254a', '#3f78c9', '#e8b45a', '#eaf2ff'], place: [8.8, 3.4, -21, 6], portrait: [1.4, 5.2, -18, 3.2], spin: 0.03, air: ['#8dc0ff', 0.9], ring: [1.3, 1.42], tilt: [0.25, 0, 0.3] }],
    },
    doors: {
      sky: ['#0b0a24', '#3a2c82', '#ff9aa0'], accent: '#ffb0b0', sun: [-0.4, 0.75, 0.5],
      bodies: [
        { surface: 'zellige', cells: 320, colors: ['#d63c43', '#8c1a28', '#ffb35a', '#ffe9dd'], place: [0.4, 4.6, -22, 1.6], portrait: [-1.9, 3.7, -19, 1.05], spin: 0.09, air: ['#ff8a8a', 0.8] },
        { surface: 'zellige', cells: 320, colors: ['#149a68', '#0a5a46', '#f0c25a', '#e6f5e8'], place: [5.2, 4.9, -23, 1.6], portrait: [0.1, 4.6, -20, 0.95], spin: -0.08, air: ['#7df0c0', 0.8], ring: [1.35, 1.75], tilt: [0.4, 0, 0.3] },
        { surface: 'zellige', cells: 320, colors: ['#f0a93a', '#a85a14', '#3c5fd0', '#fff2d6'], place: [9.6, 4.3, -22, 1.7], portrait: [1.95, 3.4, -19, 1.1], spin: 0.07, air: ['#ffd27a', 0.8] },
      ],
    },
    contact: {
      sky: ['#04122e', '#1c66bb', '#ffd9a0'], accent: '#ffd08a', sun: [0.42, 0.3, -0.72],
      bodies: [{ surface: 'home', colors: ['#0b3f86', '#2f7d4c', '#c9a463', '#f4f8ff'], place: [0, -23.4, -24, 17.5], portrait: [0, -17.4, -22, 10.5], spin: 0.014, air: ['#7cc0ff', 1.8] }],
    },
  },
};
