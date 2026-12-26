/**
 * The career wall (Wing A): a deep wall of rammed earth in front of the west wall, with one
 * lit niche per step of src/data/museumContent.js → CAREER. Each niche holds the object modelled
 * for that step (`scripts/blender/artifacts`, `npm run model:museum`), a reading rail under it
 * and its year on the wall above.
 */
export const CAREER_WALL = {
  wall: 'west',
  side: 1,
  /** Finished wall → face of the earth wall (m). */
  depth: 0.6,
  /** Meters between the middles of two niches (less from the eighth step on; the wall holds ten). */
  spacing: 1.9,
  niche: { width: 1.36, y: [0.98, 1.92], depth: 0.54 },
  /** Height the visitor looks at when a step is opened. */
  lookY: 1.36,
  /** Objects stand on this line, measured from the back of the niche. */
  objectLine: 0.24,
  /** Warm LED line behind the upper edge of each niche. */
  led: { inset: 0.05, size: [0.018, 0.01], margin: 0.06, color: '#ffe0b8', intensity: 3.4 },
  /** What that line throws on the object, evaluated in the object's own shader. */
  light: { color: '#ffe6c8', intensity: 1.15, reach: 0.3 },
  glass: { inset: 0.012, color: '#eef3f2', opacity: 0.07, roughness: 0.04, envMapIntensity: 1.5 },
  rail: { width: 1.36, height: 0.29, thickness: 0.016, y: 0.77, out: 0.13, tilt: 0.72, print: { width: 1.32, height: 0.25 }, arm: { height: 0.12, reach: 0.1 }, backlight: 0.34 },
  year: { y: 2.3, width: 0.95, height: 0.36, ink: '#33241a', opacity: 0.78 },
  /** One picture holds every print of the wall: rails above each other, years in rows below. */
  atlas: { width: 1024, years: 4, gap: 4 },
  /** Shown for a step without a modelled object. */
  plain: { size: [0.3, 0.42, 0.3], color: '#b98a5a', roughness: 0.55 },
};
