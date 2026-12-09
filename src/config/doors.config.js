/**
 * Automatic sliding glass doors (placements live in museum.config.js `doors`).
 * Distances are measured from the camera to the doorway center on the floor plane.
 */
export const DOORS_CONFIG = {
  openRadius: 2.8,
  /** Also open early when the visitor is this close AND looking toward the door. */
  lookRadius: 3.2,
  lookDot: 0.6,
  closeRadius: 3.8,
  /** Doors also react to a point this far ahead along the walk / guided-tour glide. */
  lookAhead: 3.0,
  /** Full glide duration (cubic ease-in-out). */
  glideSeconds: 0.65,

  leaf: { thickness: 0.04, stile: 0.045, muntin: 0.022, muntinHeights: [0.36, 0.68], band: [0.42, 0.52], overlap: 0.03, gapToWall: 0.035, handleLength: 0.62, handleRadius: 0.012, handleStandoff: 0.05, handleY: 1.05 },
  frame: { jamb: 0.07, casingDepthExtra: 0.03, threshold: 0.006, casing: 0.06, casingProud: 0.015 },
  track: { height: 0.09, depth: 0.07, overhang: 0.25, carriage: [0.12, 0.04, 0.03] },
  sensor: { size: [0.22, 0.035, 0.03], led: 0.012 },

  colors: {
    metal: '#1b1a18',
    bronze: '#a88a5c',
    glass: '#ccd8da',
    band: '#eef0ee',
    ledClosed: '#ffb347',
    ledOpen: '#3ddc97',
  },
  glass: { opacity: 0.26, roughness: 0.1, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.85 },
  /** Etched privacy band (fluted, frosted) across each leaf. */
  band: { opacity: 0.62, roughness: 0.55, flutePitch: 0.022, normalScale: 0.5 },

  sound: { gain: 0.12, seconds: 0.7, hiss: [900, 2600], hum: 96 },
};
