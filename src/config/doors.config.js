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

  leaf: { thickness: 0.04, solidMargin: 0.02, stile: 0.045, muntin: 0.022, muntinHeights: [0.36, 0.68], band: [0.45, 0.49], overlap: 0.03, gapToWall: 0.035, handleLength: 0.62, handleRadius: 0.012, handleStandoff: 0.05, handleY: 1.05 },
  frame: { jamb: 0.07, casingDepthExtra: 0.03, threshold: 0.006, casing: 0.06, casingProud: 0.015 },
  track: { height: 0.09, depth: 0.07, overhang: 0.25, carriage: [0.12, 0.04, 0.03] },
  sensor: { size: [0.22, 0.035, 0.03], led: 0.012 },

  colors: {
    metal: '#1b1a18',
    bronze: '#a88a5c',
    glass: '#e6eeec',
    band: '#eef0ee',
    ledClosed: '#ffb347',
    ledOpen: '#3ddc97',
  },
  glass: { opacity: 0.08, roughness: 0.03, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.9 },
  /**
   * Acid-etched frosted glass WITHOUT transmission: transmission makes three.js
   * re-render every opaque mesh into a second target each frame (it doubled the
   * draw calls whenever a door was on screen). This is a translucent sheet with a
   * fine sandblast micro-noise normal map and a Fresnel sheen from the env map.
   */
  frosted: {
    color: '#edf3f2',
    opacity: 0.48,
    roughness: 0.34,
    metalness: 0.05,
    envMapIntensity: 1.25,
    /** Sandblast micro-noise normal map: texture size (px), repeats per metre, strength. */
    noiseSize: 128,
    noiseRepeat: 3,
    noiseScale: 0.18,
  },
  /** Etched privacy band (fluted, frosted) across each leaf. */
  band: { opacity: 0.22, roughness: 0.45, flutePitch: 0.022, normalScale: 0.35 },

  sound: { gain: 0.12, seconds: 0.7, hiss: [900, 2600], hum: 96 },
};
