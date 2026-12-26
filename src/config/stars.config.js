/** The lost stars: how the ones in the museum look and move. Meters / seconds / radians. */
export const STARS = {
  storageKey: 'lost-stars',
  size: 0.13,
  depth: 0.035,
  colors: { gold: '#e9b44c', glow: '#ffcf7a' },
  /** Own light of the star, and of the soft halo behind it. */
  emissive: 0.55,
  halo: { size: 0.62, opacity: 0.34 },
  spin: 1.1,
  bob: { height: 0.05, speed: 1.7 },
  /** Found: it spins up, rises and is gone. */
  found: { seconds: 0.9, spin: 14, rise: 0.35, grow: 0.8 },
  /** Half steps plucked with each find, and with the last one. */
  chime: [0, 4, 7, 12, 16],
  fanfare: [0, 4, 5, 7, 8, 11, 12, 16, 19, 24],
  chimeStep: 0.09,
};
