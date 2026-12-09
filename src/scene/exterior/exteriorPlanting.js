/** Garden layout (meters, world space). Ground level outside the villa is y = -0.04. */
const G = -0.04;

export const EXTERIOR_PLANTING = {
  palms: [
    { pos: [-16.2, G, -2.0], scale: 1.12 },
    { pos: [-9.2, G, 9.6], scale: 1.06 },
    { pos: [16.2, G, 2.0], scale: 1.16 },
    { pos: [-2.0, G, -16.2], scale: 1.22 },
    { pos: [2.8, G, 16.4], scale: 1.14 },
  ],
  olives: [
    { pos: [-15.8, G, 2.8], scale: 1.15, variant: 'shrubA', blooms: true },
    { pos: [-9.2, G, -9.2], scale: 1.12, variant: 'shrubB', blooms: true },
    { pos: [-12.2, G, 7.6], scale: 1.1, variant: 'shrubA', blooms: false },
    { pos: [15.4, G, -2.2], scale: 1.2, variant: 'shrubB', blooms: true },
    { pos: [9.4, G, 9.4], scale: 1.08, variant: 'shrubA', blooms: true },
    { pos: [9.4, G, -9.4], scale: 1.12, variant: 'shrubB', blooms: false },
    { pos: [-2.6, G, 16.2], scale: 1.22, variant: 'shrubA', blooms: true },
    { pos: [3.6, G, -15.8], scale: 1.28, variant: 'shrubB', blooms: true },
  ],
  shrubs: [
    { pos: [-13.0, G, -4.5], yaw: 0.4 },
    { pos: [-13.2, G, 4.8], yaw: 2.1 },
    { pos: [13.0, G, 4.6], yaw: 1.3 },
    { pos: [13.3, G, -5.0], yaw: 3.0 },
    { pos: [-5.5, G, 14.0], yaw: 0.9 },
    { pos: [5.6, G, 14.2], yaw: 2.6 },
    { pos: [-4.0, G, -14.0], yaw: 1.7 },
    { pos: [6.0, G, -14.3], yaw: 0.2 },
  ],
};
