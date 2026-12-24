/**
 * The air of each world of the 2D voyage: small things that drift between you and it.
 *   kind = a shape of components/voyage/weather/weatherShader.js, size = half its height,
 *   flow = its way [x, y, z] per second, tumble = how fast it turns over (0 = always faces you),
 *   sway = how far it swings, colors = picked at random.
 */
export const WEATHER = {
  count: 84,
  countTouch: 46,
  /** The room around you that is filled, on wide and on upright screens. */
  box: { wide: [22, 13, 20], upright: [9, 14, 18] },
  /** How far it is carried when the page is read from top to bottom, and when the phone leans. */
  readLift: 9,
  lean: [3.4, 2.2],
  /** It thins out as you leave a world and thickens again once you are in the next (distance on the leg). */
  leave: [4, 26],
  arrive: 14,
  opacity: 0.9,
  /** How much fainter it is behind the words (0..1). */
  hush: 0.68,

  worlds: {
    atrium: { kind: 'chip', size: 0.17, flow: [0.12, -0.34, 0], tumble: 0.9, sway: 0.3, colors: ['#2d55d8', '#14a06c', '#f7b445', '#fbf3e2'] },
    kyntus: { kind: 'row', size: 0.09, flow: [0, 0.7, 0], tumble: 0, sway: 0, colors: ['#ffd27a', '#39d6a4', '#5fe0d0', '#ff7d6d'] },
    kqualite: { kind: 'dial', size: 0.21, flow: [0.1, 0.16, 0], tumble: 0.35, sway: 0.25, colors: ['#ffab73', '#ffd9a0', '#e8875a', '#ff8f84'] },
    diagblood: { kind: 'cell', size: 0.25, flow: [0.75, 0.12, 0.2], tumble: 0.7, sway: 0.35, colors: ['#e0203c', '#b80f2a', '#ff5a5a', '#c5122e'] },
    safevision: { kind: 'frame', size: 0.27, flow: [0.16, 0.05, 0], tumble: 0, sway: 0.5, colors: ['#a5edbd', '#cdf5c2', '#f2a63a', '#7be0b0'] },
    level: { kind: 'ember', size: 0.11, flow: [0.1, 1.15, 0], tumble: 0, sway: 0.7, colors: ['#ffcf5c', '#ff8a2a', '#ff5a2a', '#fff0c4'] },
    lab: { kind: 'dust', size: 0.06, flow: [0.05, 0.05, 0.05], tumble: 0, sway: 0.4, colors: ['#dbe5f5', '#aebbd0', '#ffffff', '#c9d1dc'] },
    timeline: { kind: 'sand', size: 0.028, flow: [3.6, -0.16, 0], tumble: 0, sway: 0.18, colors: ['#ffd9a0', '#f0a85a', '#ffbc7d', '#ffe9c9'] },
    exhibits: { kind: 'page', size: 0.21, flow: [0.22, -0.3, 0], tumble: 0.55, sway: 0.6, colors: ['#eaf2ff', '#cfe0ff', '#f6edd9', '#a3d0ff'] },
    doors: { kind: 'petal', size: 0.17, flow: [0.34, -0.42, 0], tumble: 0.85, sway: 0.7, colors: ['#ff8a9a', '#ffc2c4', '#e0566f', '#ffd9d0'] },
    contact: { kind: 'lantern', size: 0.21, flow: [0.06, 0.34, 0], tumble: 0, sway: 0.28, colors: ['#ffb35a', '#ffd08a', '#ff9a4a', '#ffe0ad'] },
  },
};
