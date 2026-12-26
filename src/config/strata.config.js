/**
 * The layers of earth that stand for the years of a career: the wall that rises on the loading page of
 * the museum, and the night version of it on the door of the 2D pages. `layers` from the bottom up:
 * [height (any unit), colour, seam = colour of the thin line on top (optional)].
 */
export const STRATA = {
  /** How far a boundary swings up and down, as a share of the height, and how many points draw it. */
  swing: 0.011,
  points: 28,

  museum: {
    /** The wall stops here (share of the screen): Zelli stands on it. */
    fillTo: 0.9,
    layers: [
      [9, '#a98563'], [5, '#c39f79', '#1e3a8a'], [8, '#b8926c'], [4, '#dcc6a4'], [10, '#c9a882'], [3, '#8f9f86', '#047857'],
      [8, '#d8bf9b'], [6, '#bf9a76'], [9, '#e3d2b5', '#c79a58'], [5, '#cfb08a'], [8, '#ddc8a8'], [4, '#c4a37f'], [9, '#ebdfc9'], [6, '#d9c4a2'], [6, '#f1e8d8'],
    ],
    /** How fast the wall catches up with the real progress, and Zelli with the wall (1/s). */
    followRate: 3.2,
    robotRate: 7,
    /** Where Zelli stands, across the screen. */
    robotAt: 0.85,
    /** The two leaves sliding open (ms); keep in step with StrataDoors.module.css. */
    openMs: 1150,
  },

  night: {
    layers: [
      [8, '#101c58'], [5, '#16277a', '#e9b558'], [9, '#0f1a50'], [4, '#1b3a7c'], [10, '#122062'], [3, '#0d5a4a', '#5fe0b0'], [8, '#17297c'], [6, '#0f1b55'],
      [9, '#1a3088', '#e9b558'], [5, '#112064'], [9, '#1c2f86'], [4, '#0c5548'], [9, '#142570'], [6, '#1b2f84', '#ffd79a'], [8, '#101b52'],
    ],
  },
};
