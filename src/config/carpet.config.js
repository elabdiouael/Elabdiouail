/**
 * Bsat rri7, the flying carpet: how it is woven, how it ripples, where it waits in the museum and the
 * way it flies. Zelli rides the same one between the worlds of the 2D portfolio. Meters / seconds / radians.
 */
export const CARPET = {
  /** Seat id in the visitor store. */
  id: 'seat-carpet',
  /** Width and length; the head of the carpet points to +Z. */
  size: [0.98, 1.8],
  segments: [12, 34],
  fringe: { length: 0.1, count: 34, width: 0.012 },

  /** Woven picture: canvas size (px), size of a knot, and the colours of the wool. `gold` = once all eight stars are found. */
  weave: {
    canvas: [512, 900],
    knot: 3,
    wool: { ground: '#8f1d2c', field: '#1d3a86', star: '#e2b04e', leaf: '#0c7a58', ivory: '#f4e9d2', dark: '#3b0e18' },
    gold: { ground: '#d39a2f', field: '#14235c', star: '#ffe08a', leaf: '#f3bd4a', ivory: '#fff6da', dark: '#5a3708' },
  },

  /** Waves of the cloth: height, waves per meter, speed; `rest` = share of it while it waits; `curl` = how much the head and the tail turn up. */
  ripple: { height: 0.034, waves: 5.4, speed: 5.2, rest: 0.45, curl: 0.11 },

  /** It waits at the first point of the flight, beside the reception desk. */
  dock: { bob: 0.03, bobSpeed: 1.5 },

  /** The visitor sits at the back: eye on the carpet [right, up, forward], first glance, how far the head turns, where one gets off. */
  rider: { eye: [0.2, 0.92, -0.74], glance: -0.1, look: { yawLimit: 2.5, pitchMin: -0.9, pitchMax: 1 }, exit: 1.25, lean: 0.45 },
  /** Zelli steers from the front corner [right, up, forward]; seconds to hop on, and how softly it holds on. */
  pilot: { place: [-0.33, 0.03, 0.7], hop: 0.7, turn: 0.75 },

  /**
   * The flight, as points of a closed curve [x, height of the carpet, z]. It starts and ends at the dock.
   * Doorways are 2.7 m high and the curtain of the cinema 2.55 m: the rider's head is `rider.eye` above it.
   * `halt` = where it stands still for a while when the visitor's device asks for less motion.
   */
  flight: {
    points: [
      [2.35, 0.34, 3.3], [2.1, 0.9, 2.3], [1.2, 1.25, 1.1], [0, 1.2, 0], [-0.6, 1.4, -1.5],
      { place: [-1.75, 1.65, -3.4], halt: true }, [-1.2, 1.7, -5.1], [0.8, 1.7, -5.4], [2.1, 1.6, -4.0], [1.2, 1.35, -1.8], [0, 1.2, 0],
      [-1.4, 1.5, 1.5], [-2.35, 1.35, 3.2], [-3.1, 1.1, 4.7], [-4.0, 1.0, 4.95], [-5.2, 1.15, 4.8],
      { place: [-8.0, 1.6, 4.6], halt: true }, [-10.1, 1.75, 3.0], [-10.3, 1.75, 0.2], { place: [-10.1, 1.7, -3.0], halt: true }, [-8.6, 1.7, -5.2], [-6.7, 1.6, -4.4],
      [-6.1, 1.6, -1.4], [-6.0, 1.5, 2.0], [-5.6, 1.15, 4.3], [-4.0, 1.0, 4.95], [-2.3, 1.7, 5.1], { place: [0, 2.2, 5.6], halt: true }, [2.3, 1.6, 5.2],
      [4.0, 1.05, 4.75], [4.85, 1.05, 3.8], [4.97, 1.05, 2.2], [4.97, 1.3, 0.6], [5.1, 1.9, -1.4],
      [6.1, 2.35, -3.3], { place: [8.1, 2.4, -3.6], halt: true }, [9.9, 2.6, -2.4], [9.7, 2.75, -0.5], [7.9, 2.6, 0.0], [6.1, 2.1, -0.2], [5.15, 1.6, 0.6],
      [4.97, 1.1, 2.2], [4.85, 1.05, 3.8], [4.0, 1.05, 4.75], [2.8, 0.8, 4.6],
    ],
    /** Speed at full flight and as it takes off or lands, how hard it gathers speed (m/s²) and the fastest it turns (rad/s). */
    speed: 1.95,
    slowest: 0.3,
    gather: 0.9,
    turnRate: 0.85,
    /** How much it leans into a turn (radians per rad/s, and at most), its nose follows the climb, and how softly it does. */
    bankPer: 0.3,
    bank: 0.26,
    climb: 0.35,
    lambda: 3.2,
    /** With reduced motion: seconds at each halt, no flight in between. */
    haltSeconds: 6,
  },
  /** Left on the way, it folds itself away and is back at the dock after this long. */
  homeSeconds: 0.55,

  /** The light that travels with it (only the carpet sees it), and its shadow on the floor. */
  light: { offset: [0.5, 1.5, 0.5], color: '#fff1dc', intensity: 2.3, zones: { wingB: 0.5, auditorium: 0.32 }, lambda: 2.5 },
  shadow: { size: [1.5, 2.4], opacity: 0.42, fade: 2.6, lift: 0.012 },

  /** Golden stars it leaves behind: how many, one every so many meters, how long they last and how they sink. */
  dust: { count: 60, every: 0.13, seconds: 2.4, size: [0.018, 0.05], spread: [0.5, 0.06], sink: 0.16, colors: ['#ffd98a', '#f3b84c', '#8fe3c4'] },

  /** One plucked string every `every` meters (half steps in hijaz, see feel.config); `wind` = the air around you. */
  music: { every: 0.98, level: 0.5, tune: [0, 7, 4, 5, 7, 8, 7, 5, 4, 5, 1, 4, 0, 12, 11, 8, 7, 8, 5, 7, 4, 5, 1, 0], wind: { gain: 0.05, band: 420, sweep: 260, lambda: 1.6 } },
};
