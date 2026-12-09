/**
 * Furniture, planting and sculpture placements (meters, rotation in radians).
 * Model `height` is the real-world height each scan is normalized to.
 */
const PI = Math.PI;

export const FURNITURE = {
  bench: { length: 1.9, depth: 0.5, seatHeight: 0.44, cushion: 0.09, legInset: 0.16, legSize: 0.04 },
  benches: [
    { key: 'b1', pos: [12, 0, 7.4], rotY: PI / 2 },
    { key: 'b2', pos: [12, 0, -1.6], rotY: PI / 2 },
    { key: 'b3', pos: [12, 0, -7.4], rotY: 0 },
    { key: 'a1', pos: [-13.2, 0, -6.2], rotY: 0 },
  ],

  models: [
    // Lounge conversation group facing the glazing
    { key: 'sofa', slot: 'sofa', height: 0.82, pos: [0, 0, -4.6], rotY: PI, shadow: [2.9, 1.1] },
    { key: 'table', slot: 'coffeeTable', height: 0.4, pos: [0, 0, -6.3], rotY: PI / 2, shadow: [1.4, 0.8] },
    { key: 'chairL', slot: 'loungeChair', height: 0.95, pos: [-2.1, 0, -7.9], rotY: 0.35, shadow: [1.0, 1.1] },
    { key: 'chairR', slot: 'loungeChair', height: 0.95, pos: [2.1, 0, -7.9], rotY: -0.35, shadow: [1.0, 1.1] },
    { key: 'books', slot: 'books', height: 0.2, pos: [-0.2, 0.4, -6.4], rotY: 0.3 },
    { key: 'vaseTable', slot: 'vaseB', height: 0.3, pos: [0.25, 0.4, -6.0], rotY: 0 },
    // Wing A reading corner
    { key: 'armA1', slot: 'armChair', height: 0.92, pos: [-16.6, 0, 10.4], rotY: PI * 0.75, shadow: [0.95, 0.95] },
    { key: 'armA2', slot: 'armChair', height: 0.92, pos: [-14.6, 0, 10.6], rotY: PI * 1.1, shadow: [0.95, 0.95] },
    { key: 'lampA', slot: 'deskLamp', height: 0.55, pos: [-15.6, 0.62, 11.3], rotY: PI },
    // Planting at skylight corners and transitions
    { key: 'plantAtriumW', slot: 'plantTall', height: 2.1, pos: [-5.1, 0, 11.1], rotY: 0.4, shadow: [0.8, 0.8] },
    { key: 'plantAtriumE', slot: 'plantBushy', height: 2.3, pos: [5.1, 0, 11.1], rotY: 1.1, shadow: [0.8, 0.8] },
    { key: 'plantLoungeW', slot: 'plantBushy', height: 2.4, pos: [-5.2, 0, -11.1], rotY: 2.2, shadow: [0.8, 0.8] },
    { key: 'plantLoungeE', slot: 'plantTall', height: 2.2, pos: [5.2, 0, -11.1], rotY: 0.9, shadow: [0.8, 0.8] },
    { key: 'plantWingB', slot: 'plantTall', height: 2.0, pos: [17.1, 0, 11.1], rotY: 2.6, shadow: [0.8, 0.8] },
    { key: 'plantWingA', slot: 'plantBushy', height: 2.2, pos: [-17.1, 0, -11.1], rotY: 0.2, shadow: [0.8, 0.8] },
    { key: 'calathea', slot: 'plantCalathea', height: 0.62, pos: [2.3, 0, 4.0], rotY: 0.6, shadow: [0.9, 0.7] },
  ],

  /** White plinths carrying sculptural objects. */
  plinths: [
    { key: 'bust', pos: [-4.1, 0, 1.4], size: [0.46, 1.05, 0.46], object: { slot: 'bust', height: 0.52, rotY: 0.5 } },
    { key: 'vase', pos: [4.1, 0, 1.4], size: [0.42, 0.9, 0.42], object: { slot: 'vaseA', height: 0.48, rotY: 0 } },
    { key: 'lampPlinth', pos: [-15.6, 0, 11.3], size: [0.5, 0.62, 0.5], object: null },
  ],
  plinthColor: '#f1efea',
};
