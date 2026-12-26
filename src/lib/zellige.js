const TIP = 0.5;
/** Inner corners of the star: where two squares turned by 45° cross each other. */
const WAIST = 0.5 * Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);

const polar = (r, a) => [r * Math.cos(a), r * Math.sin(a)];

/** The eight-pointed star of Zelli's belt and speech box: one unit cell, centered on 0,0 (16 points, counter-clockwise). */
export function starPoints() {
  return Array.from({ length: 16 }, (_, i) => polar(i % 2 ? WAIST : TIP, (i * Math.PI) / 8));
}
