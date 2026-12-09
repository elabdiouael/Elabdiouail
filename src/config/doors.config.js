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
  /** Full glide duration (cubic ease-in-out). */
  glideSeconds: 0.65,

  leaf: { thickness: 0.04, stile: 0.045, overlap: 0.03, gapToWall: 0.035, handleLength: 0.62, handleRadius: 0.012, handleStandoff: 0.05, handleY: 1.05 },
  frame: { jamb: 0.05, casingDepthExtra: 0.03, threshold: 0.006 },
  track: { height: 0.09, depth: 0.07, overhang: 0.25, carriage: [0.12, 0.04, 0.03] },
  sensor: { size: [0.22, 0.035, 0.03], led: 0.012 },

  colors: {
    metal: '#1b1a18',
    bronze: '#8a6a45',
    glass: '#d9ddd6',
    ledClosed: '#ffb347',
    ledOpen: '#3ddc97',
  },
  glass: { opacity: 0.24, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.4, flutePitch: 0.022, normalScale: 0.6 },

  sound: { gain: 0.12, seconds: 0.7, hiss: [900, 2600], hum: 96 },
};
