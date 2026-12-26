/**
 * Wall decor: room signs above every doorway and framed art prints.
 * Placement uses wall runs from museum.config.js (`wall`, `along`, `side`, `y`),
 * see wallMount() in src/data/placements.js.
 */
export const DECOR = {
  /**
   * Dimensional bronze room signs above the doors. Each doorway carries the name of
   * the room you are about to enter, on the face you see it from.
   */
  sign: {
    w: 1.5, h: 0.36, depth: 0.03, standoff: 0.03, y: 3.22, canvasWidth: 1500,
    plate: '#2b2622', text: '#f1e8d8', accent: '#c29a62', meta: '#b9ab95', emissive: 0.32,
    metalness: 0.55, roughness: 0.42,
  },
  signs: [
    { key: 'toWingA', wall: 'atriumWest', along: 4.9, side: 1, tag: 'Wing A', title: 'About & Career', meta: 'Biography · Timeline · Skills' },
    { key: 'toWingB', wall: 'atriumEast', along: 4.9, side: -1, tag: 'Wing B', title: 'Project Cinema', meta: 'Six video exhibits' },
    { key: 'toLounge', wall: 'atriumNorth', along: 0, side: 1, tag: 'Lounge', title: 'Courtyard View', meta: 'Zen garden · Reading' },
    { key: 'fromWingA', wall: 'atriumWest', along: 4.9, side: -1, tag: 'Atrium', title: 'Reception', meta: 'Entrance · Guided tour' },
    { key: 'fromWingB', wall: 'atriumEast', along: 4.9, side: 1, tag: 'Atrium', title: 'Reception', meta: 'Entrance · Guided tour' },
    { key: 'fromLounge', wall: 'atriumNorth', along: 0, side: -1, tag: 'Atrium', title: 'Reception', meta: 'Entrance · Guided tour' },
  ],

  /** Framed prints: thin frame, wide off-white mat, generated abstract artwork. */
  frame: { depth: 0.035, border: 0.028, mat: 0.08, standoff: 0.02, canvasWidth: 900, matColor: '#f4efe6' },
  frameFinishes: {
    oak: { color: '#8a6440', metalness: 0, roughness: 0.55 },
    black: { color: '#1f1d1b', metalness: 0.4, roughness: 0.45 },
    brass: { color: '#a98550', metalness: 0.85, roughness: 0.32 },
  },
  /** `style`: arches | sun | bands | blocks (see drawAbstractArt.js). */
  artworks: [
    { key: 'artWingA', wall: 'loungeWest', along: -3.0, side: -1, y: 1.8, w: 1.75, h: 1.2, finish: 'oak', style: 'arches', palette: ['#efe6d6', '#c2643c', '#d9a35c', '#3f5a54'] },
    { key: 'artLounge', wall: 'loungeEast', along: -2.6, side: -1, y: 1.78, w: 0.95, h: 1.25, finish: 'black', style: 'sun', palette: ['#ece2d0', '#b8553a', '#2f4b5a', '#d6b07a'] },
    { key: 'artNook', wall: 'southA', along: -7.95, side: -1, y: 1.95, w: 1.1, h: 0.8, finish: 'brass', style: 'bands', palette: ['#f0e8da', '#8f4a32', '#c99a5b', '#2c3a44'] },
    { key: 'artAtriumW', wall: 'atriumWest', along: 6.95, side: 1, y: 1.7, w: 0.8, h: 1.05, finish: 'black', style: 'blocks', palette: ['#efe7d9', '#1e3a5f', '#c8783f', '#e1c38f'] },
    { key: 'artAtriumE', wall: 'atriumEast', along: 6.95, side: -1, y: 1.7, w: 0.8, h: 1.05, finish: 'black', style: 'arches', palette: ['#ede4d3', '#2f5a4a', '#c79a54', '#a24a32'] },
    { key: 'artWingASouth', wall: 'southA', along: -6.35, side: -1, y: 1.7, w: 0.85, h: 1.1, finish: 'oak', style: 'sun', palette: ['#f1e9dc', '#d08a3a', '#5a3a2c', '#9fb2a4'] },
  ],
};
