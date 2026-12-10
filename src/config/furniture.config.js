/**
 * Furniture, planting and sculpture placements (meters, rotation in radians).
 * Model `height` is the real-world height each scan is normalized to.
 * Scans face +Z at rotY = 0.
 */
const PI = Math.PI;

export const FURNITURE = {
  /** `planter` = the scan ships without a pot: seat it in a sculpted planter. */
  models: [
    // Lounge: two lounge chairs angled at the courtyard view around a low table
    { key: 'chairL', slot: 'loungeChair', height: 0.95, pos: [-1.35, 0, -4.3], rotY: 2.72, shadow: [1.0, 1.1] },
    { key: 'chairR', slot: 'loungeChair', height: 0.95, pos: [1.35, 0, -4.3], rotY: -2.72, shadow: [1.0, 1.1] },
    { key: 'table', slot: 'coffeeTable', height: 0.4, pos: [0, 0, -5.35], rotY: PI / 2, shadow: [1.4, 0.8] },
    { key: 'books', slot: 'books', height: 0.2, pos: [-0.25, 0.4, -5.4], rotY: 0.3 },
    { key: 'vaseTable', slot: 'vaseB', height: 0.3, pos: [0.3, 0.4, -5.2], rotY: 0 },
    // Reading nook (Wing A, south-west corner)
    { key: 'armA1', slot: 'armChair', height: 0.9, pos: [-10.85, 0, 6.05], rotY: 2.2, shadow: [0.95, 0.95] },
    { key: 'armA2', slot: 'armChair', height: 0.9, pos: [-9.2, 0, 7.15], rotY: -2.84, shadow: [0.95, 0.95] },
    // Planting at corners and transitions
    { key: 'plantLoungeW', slot: 'plantTall', height: 1.9, pos: [-3.35, 0, -6.35], rotY: 0.9, shadow: [0.8, 0.8] },
    { key: 'plantLoungeE', slot: 'plantBushy', height: 1.75, pos: [3.35, 0, -6.35], rotY: 2.2, shadow: [0.8, 0.8], planter: 'stone' },
    { key: 'plantWingA', slot: 'plantTall', height: 1.8, pos: [-4.65, 0, -6.35], rotY: 0.2, shadow: [0.8, 0.8] },
    { key: 'calatheaW', slot: 'plantCalathea', height: 0.55, pos: [-3.35, 0, 7.3], rotY: 0.6, shadow: [0.7, 0.7], planter: 'terracotta' },
    { key: 'calatheaE', slot: 'plantCalathea', height: 0.55, pos: [3.35, 0, 7.3], rotY: 2.1, shadow: [0.7, 0.7], planter: 'terracotta' },

    // Cinema: black leather sofas ~2.7 m from the screen each one faces, with side tables
    // Cinema screening lounge: the modular L-sofa is procedural (cinemaLounge below);
    // two accent armchairs face the west screens, a low table + ottoman serve the sofa.
    { key: 'armCinemaGallery', slot: 'armChair', height: 0.9, pos: [6.3, 0, -3.3], rotY: -PI / 2 - 0.2, shadow: [0.95, 0.95] },
    { key: 'armCinemaOrbit', slot: 'armChair', height: 0.9, pos: [6.3, 0, 3.9], rotY: -PI / 2 + 0.35, shadow: [0.95, 0.95] },
    { key: 'cinemaTable', slot: 'coffeeTable', height: 0.38, pos: [9.95, 0, 1.25], rotY: 0, shadow: [0.8, 1.4] },
    // Table top: x 9.66–10.24, z 0.66–1.84 at y 0.38. Props stay inside it.
    { key: 'cinemaTeaSet', slot: 'teaSet', height: 0.1, pos: [9.95, 0.38, 1.42], rotY: PI / 2 },
    { key: 'cinemaBooks', slot: 'books', height: 0.1, pos: [10.1, 0.38, 0.86], rotY: PI / 2 },
    { key: 'cinemaOttoman', slot: 'ottoman', height: 0.42, pos: [10.55, 0, 3.35], rotY: 0.3, shadow: [0.6, 0.6] },
    { key: 'plantCinemaSE', slot: 'plantTall', height: 1.85, pos: [11.35, 0, 7.35], rotY: 1.2, shadow: [0.8, 0.8] },
    { key: 'plantCinemaSW', slot: 'plantBushy', height: 1.7, pos: [4.75, 0, 7.3], rotY: 0.5, shadow: [0.8, 0.8], planter: 'stone' },
    // Wing A: a sofa and round marble table facing the career timeline
    { key: 'sofaTimeline', slot: 'sofa', height: 0.78, pos: [-9.3, 0, -1.2], rotY: -PI / 2, shadow: [2.0, 0.95] },
    { key: 'tableTimeline', slot: 'roundTable', height: 0.42, pos: [-10.55, 0, -1.2], rotY: 0, shadow: [1.1, 1.1] },
    { key: 'tableTimelineBooks', slot: 'books', height: 0.16, pos: [-10.6, 0.42, -1.4], rotY: 0.5 },
    { key: 'tableTimelineVase', slot: 'vaseB', height: 0.3, pos: [-10.4, 0.42, -0.9], rotY: 0 },
    // Wing A: oak sideboard on the east wall with brass, books and a succulent (art above)
    { key: 'sideboardA', slot: 'sideboard', height: 0.7, pos: [-4.45, 0, -3.0], rotY: -PI / 2, shadow: [2.5, 0.55] },
    { key: 'sideboardABrass', slot: 'brassVase', height: 0.52, pos: [-4.45, 0.7, -3.8], rotY: 0 },
    { key: 'sideboardABooks', slot: 'books', height: 0.16, pos: [-4.45, 0.7, -2.95], rotY: 1.4 },
    { key: 'sideboardAPlant', slot: 'succulent', height: 0.28, pos: [-4.45, 0.7, -2.25], rotY: 0 },
    // Lounge: matching sideboard on the east wall, opposite the floor-lamp vignette
    { key: 'sideboardL', slot: 'sideboard', height: 0.7, pos: [3.55, 0, -2.6], rotY: -PI / 2, shadow: [2.5, 0.55] },
    { key: 'sideboardLPot', slot: 'ceramicPot', height: 0.24, pos: [3.55, 0.7, -3.35], rotY: 0.8 },
    { key: 'sideboardLBooks', slot: 'books', height: 0.16, pos: [3.55, 0.7, -2.6], rotY: 1.7 },
    { key: 'sideboardLPlant', slot: 'succulent', height: 0.28, pos: [3.55, 0.7, -1.9], rotY: 0.9 },
  ],

  /**
   * Cinema screening lounge: one modular upholstered L-sofa built from sections.
   * Each section: center [x, z], length along its back, rotY (facing; 0 = +Z),
   * arms at its local -x / +x ends. `seats` are sit anchors (pos = cushion center).
   */
  cinemaLounge: {
    fabric: { color: '#6e6258', roughness: 0.92, sheen: 0.8, sheenRoughness: 0.55, sheenColor: '#d8c8b8' },
    plinth: { color: '#1d1a17', height: 0.1, inset: 0.05 },
    pillowColors: ['#b68a5c', '#3f4a55', '#cdbfa8'],
    depth: 0.98,
    seatHeight: 0.43,
    cushionThickness: 0.17,
    backHeight: 0.82,
    backThickness: 0.24,
    armWidth: 0.2,
    armHeight: 0.62,
    radius: 0.05,
    sections: [
      { key: 'main', center: [8.28, 1.4], length: 3.0, rotY: PI / 2, armLeft: true, armRight: false },
      { key: 'return', center: [9.0, -0.55], length: 2.4, rotY: 0, armLeft: false, armRight: true },
    ],
    seats: [
      { key: 'loungeMainA', pos: [8.3, 0, 0.45], rotY: PI / 2 },
      { key: 'loungeMainB', pos: [8.3, 0, 1.45], rotY: PI / 2 },
      { key: 'loungeMainC', pos: [8.3, 0, 2.4], rotY: PI / 2 },
      { key: 'loungeReturn', pos: [9.6, 0, -0.5], rotY: 0 },
    ],
  },

  /** Cinema control tablet on the screening-lounge coffee table. */
  cinemaTablet: { pos: [9.82, 0.38, 0.88], rotY: -PI / 2, size: [0.3, 0.21], thickness: 0.008, bezel: 0.01, emissive: 1.4, canvas: [768, 538] },

  /** Sculpted planters: tapered body (lathe), rolled lip and dark soil. */
  planters: {
    terracotta: { radiusTop: 0.27, radiusBottom: 0.2, height: 0.5, color: '#a5583a', roughness: 0.85 },
    stone: { radiusTop: 0.36, radiusBottom: 0.3, height: 0.42, color: '#3b3733', roughness: 0.7 },
    soilColor: '#2a211b',
    soilInset: 0.04,
  },

  /** Rugs: woven low-pile wool slabs (top at y = thickness, nothing coplanar). */
  rugs: [
    { key: 'lounge', center: [0, -4.95], size: [3.8, 2.7], rotY: 0, palette: ['#d8cbb5', '#b9a688', '#8c5a3c'] },
    { key: 'nook', center: [-10.3, 6.65], size: [2.9, 2.3], rotY: 0, palette: ['#d2bf9e', '#9c7a56', '#5e3d2a'] },
    // Cinema: deep charcoal wool carpet under the sofas (quiets the bright stone in the dark hall)
    { key: 'cinema', center: [8.2, 0.2], size: [5.4, 11.0], rotY: 0, textureSize: 1024, palette: ['#3b3430', '#2a2420', '#7a6048'] },
  ],
  rugThickness: 0.012,

  /** Reading nook: travertine-topped walnut side table, stacked books, cup and the lamp. */
  nook: {
    table: { pos: [-10.55, 0, 7.4], topRadius: 0.3, topThickness: 0.035, height: 0.52, baseColor: '#4a3426' },
    lamp: { slot: 'deskLamp', height: 0.5, rotY: 0.6 },
    /** Warm bulb (2700K point light) inside the lamp shade. */
    bulb: [-10.44, 0.98, 7.32],
    books: [
      { size: [0.24, 0.03, 0.17], color: '#2f4b46' },
      { size: [0.22, 0.025, 0.16], color: '#c8b48f' },
      { size: [0.2, 0.028, 0.15], color: '#7a3b2a' },
    ],
    cup: { radius: 0.038, height: 0.075, color: '#ece4d6' },
  },

  /**
   * Fluted travertine plinths carrying sculptural objects; `lightFrom` = side the track
   * head lights them from. Each has an angled museum label and an oak-slat backdrop
   * on the wall behind (`backdrop.wall` / `along` / `side`).
   */
  plinths: [
    {
      key: 'bust', pos: [-3.0, 0, 1.0], size: [0.46, 1.0, 0.46], lightFrom: [0, 0, 1], object: { slot: 'bust', height: 0.5, rotY: 0.5 },
      label: { title: 'Marble Bust', meta: 'Photogrammetry scan · CC0' },
      backdrop: { wall: 'atriumNorth', along: -3.0, side: 1, w: 1.25, h: 2.5 },
    },
    {
      key: 'vase', pos: [3.0, 0, 1.0], size: [0.44, 0.9, 0.44], lightFrom: [0, 0, 1], object: { slot: 'vaseA', height: 0.46, rotY: 0 },
      label: { title: 'Glazed Vessel', meta: 'Ceramic scan · CC0' },
      backdrop: { wall: 'atriumNorth', along: 3.0, side: 1, w: 1.25, h: 2.5 },
    },
  ],
  plinthColor: '#d9c7a8',
  /** Vertical flutes on every plinth face + the angled brushed-metal label beside it. */
  plinthFlutes: { radius: 0.014, pitch: 0.052, inset: 0.05 },
  plinthLabel: { w: 0.26, h: 0.15, height: 0.95, tilt: 0.5, offset: [0.42, 0.08], canvasWidth: 520 },

  /**
   * Lounge corner vignette (west wall, between the door and the glazing): oak-slat
   * panel, low travertine console with monographs + vessel, glowing floor lamp.
   */
  vignette: {
    panel: { wall: 'loungeWest', along: -2.3, side: 1, w: 1.5, h: 2.9 },
    console: { pos: [-3.55, 0, -2.3], size: [0.42, 0.42, 1.5], color: '#cdb995' },
    books: [
      { size: [0.3, 0.035, 0.23], color: '#1f2a33' },
      { size: [0.28, 0.03, 0.22], color: '#d8c9ab' },
      { size: [0.26, 0.04, 0.2], color: '#8c4a32' },
    ],
    vessel: { slot: 'vaseB', height: 0.34 },
    lamp: { pos: [-3.55, 0, -1.25], height: 1.62, shadeRadius: [0.16, 0.2], shadeHeight: 0.3, color: '#f3e6cf', glow: '#ffc684', glowIntensity: 2.2 },
  },

  /** Lit oak display niches flanking the hero screen in the cinema (shadow boxes). */
  niches: [
    { key: 'nicheW', wall: 'northB', along: 5.1, side: 1, y: 1.4, w: 0.62, h: 0.9, d: 0.28, object: { slot: 'vaseB', height: 0.4 } },
    { key: 'nicheE', wall: 'northB', along: 10.9, side: 1, y: 1.4, w: 0.62, h: 0.9, d: 0.28, object: { slot: 'vaseA', height: 0.44 } },
  ],
};
