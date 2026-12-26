/** A four-pointed spark one unit across, centered on 0,0: [x, y] points, counter-clockwise. `waist` = how slim it is. */
export function sparkPoints(waist = 0.16) {
  return Array.from({ length: 8 }, (_, i) => {
    const r = i % 2 ? waist : 0.5;
    const a = (i * Math.PI) / 4;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
}

/** The same spark as SVG path data, `size` units across. */
export const sparkPath = (size) => `M${sparkPoints().map(([x, y]) => `${(x * size).toFixed(2)} ${(y * size).toFixed(2)}`).join('L')}Z`;
