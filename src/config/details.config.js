/** Small living details: the courtyard's fountain and butterflies. */
export const DETAILS = {
  /** The fountain in the pool: a drum of honed stone and a plain bowl that spills over. Lengths in meters above the pool. */
  fountain: {
    position: [1.5, -0.03, -9.2],
    /** Drum: radius, wall top, width of the rim, water level. */
    basin: { radius: 0.56, wall: 0.36, rim: 0.1, rimHeight: 0.055, water: 0.375 },
    /** Shallow bowl on its stem. */
    bowl: { radius: 0.34, lip: 0.93, water: 0.912 },
    colors: { stone: '#d9d2c4', bowl: '#efeae0', brass: '#c08c45', water: '#2f6f6c' },
    /** Water falling from the lip into the basin, and the spring in its middle. */
    streams: { count: 8, width: 0.034, reach: 0.085, speed: 1.9 },
    crown: { count: 6, width: 0.014, height: 0.1, reach: 0.15 },
    /** Brightness of the falling water by day and at night. */
    light: { day: 1.15, night: 0.34 },
    ripple: { tile: 1.4, speed: [0.05, 0.035], normalScale: 0.32 },
  },

  /** Butterflies between the bamboo and the pool; asleep at night. */
  butterflies: {
    wing: 0.13,
    items: [
      { color: '#3f66d8', center: [-1.3, 1.2, -8.2], reach: [1.7, 0.45, 0.9] },
      { color: '#e8893a', center: [1.4, 1.05, -8.5], reach: [1.5, 0.4, 1.1] },
      { color: '#23a57c', center: [2.6, 1.55, -9.8], reach: [1.2, 0.5, 0.9] },
      { color: '#f2c75a', center: [-2.7, 0.95, -9.9], reach: [1.1, 0.35, 0.8] },
      { color: '#5b86ea', center: [0.3, 1.7, -10.4], reach: [1.9, 0.4, 0.7] },
    ],
    speed: 0.34, flap: 15,
    /** Mood glow at which they are gone. */
    bedtime: 0.8,
  },
};
