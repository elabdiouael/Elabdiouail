/**
 * Museum map: the always-on corner mini-map and the full map overlay
 * (press N) with click-to-teleport pins. Plan coordinates are world meters
 * (x → right, z → down on screen; -Z = north is up).
 */
export const MINIMAP_CONFIG = {
  /** World-space window drawn by the plan, in meters: [minX, minZ, width, depth]. */
  viewBox: [-12.6, -7.6, 25.2, 16.2],
  /** Corner widget width in px (height follows the plan's aspect). */
  cornerWidth: 208,
  /** Player arrow size and the facing cone, in meters. */
  arrow: { size: 0.9, coneLength: 3.4, coneHalfAngle: 0.5 },
  /** Dot of the robot companion, in meters. */
  robotRadius: 0.26,
  /** Pin radius in meters (corner widget / full overlay). */
  pinRadius: { corner: 0.32, overlay: 0.42 },
  /** Room labels drawn on the plan (world x, z); the words are in src/data/ui. */
  labels: [
    { zone: 'atrium', x: 0, z: 1.3 },
    { zone: 'lounge', x: 0, z: -4.4 },
    { zone: 'wingA', x: -8, z: -5.4 },
    { zone: 'auditorium', x: 8, z: -4.4 },
    { zone: 'wingB', x: 8, z: 4.2 },
  ],
  /** Pin color per exhibit kind (royal blue = biography, emerald = projects). */
  kindColors: {
    about: '#1e3a8a',
    terminal: '#1e3a8a',
    cvHeader: '#1e3a8a',
    timeline: '#2f4fae',
    skills: '#1e3a8a',
    project: '#047857',
  },
  colors: {
    floor: '#f4f1ea',
    floorDark: '#e7e1d6',
    wall: '#2b2a28',
    label: '#8a8378',
    player: '#b3202a',
    robot: '#047857',
    cone: 'rgba(179, 32, 42, 0.16)',
  },
  /** Per-zone floor tint key (dark = the charcoal project cinema). */
  darkZones: ['wingB', 'auditorium'],
  /** Stroke width of the zone outlines, in meters. */
  wallStroke: 0.22,
  /** The way Zelli leads along. */
  wayStroke: 0.22,
  wayDash: '0.1 0.45',
};
