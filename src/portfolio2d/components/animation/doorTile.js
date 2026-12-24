import { crossPoints, starPoints } from '@/lib/zellige';

const CELL = 100;
const GLAZES = ['#2348bd', '#0f8a5d', '#e9a436', '#2348bd'];
const path = (points, x, y) => `M${points.map(([a, b]) => `${((a + x) * CELL).toFixed(1)} ${((b + y) * CELL).toFixed(1)}`).join('L')}Z`;

/**
 * Four cells of the star-and-cross pattern as a CSS image that repeats without a seam, with a star in
 * the middle of its first cell. `glazed` = the tiles are laid; otherwise only their outline is drawn.
 */
export function doorTile(glazed) {
  const stars = [[0.5, 0.5], [1.5, 0.5], [0.5, 1.5], [1.5, 1.5]].map(([x, y], i) => `<path d="${path(starPoints(), x, y)}" ${glazed ? `fill="${GLAZES[i]}"` : ''}/><path d="${path(starPoints().map(([a, b]) => [a * 0.42, b * 0.42]), x, y)}" ${glazed ? 'fill="#f6efdf"' : ''}/>`);
  const crosses = [0, 1, 2].flatMap((x) => [0, 1, 2].map((y) => `<path d="${path(crossPoints(), x, y)}" ${glazed ? 'fill="#efe6d2"' : ''}/>`));
  const look = glazed ? 'stroke="#0a1238" stroke-width="5"' : 'fill="none" stroke="#7f8fd0" stroke-opacity=".34" stroke-width="1.6"';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${CELL * 2}" height="${CELL * 2}" viewBox="0 0 ${CELL * 2} ${CELL * 2}"><g ${look} stroke-linejoin="round">${crosses.join('')}${stars.join('')}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
