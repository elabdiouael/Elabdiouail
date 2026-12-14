/**
 * Samples a word into exactly `n` mosaic grid cells: the text is drawn on an
 * offscreen canvas, then the coarsest grid that still has at least `n` filled
 * cells is kept (an orderly, zellige-like lattice rather than random dots).
 * Returns { points: Float32Array (x, y pairs, width-normalized to 1), aspect }.
 * Client-only (needs a canvas); returns null on the server.
 */
export function glyphPoints(text, n, { font, canvasWidth, canvasHeight, alphaCut, minStep }) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#000';
  // Shrink the type until it fits the canvas width with a small margin.
  const fit = Math.min(1, (canvasWidth * 0.94) / Math.max(1, ctx.measureText(text).width));
  ctx.setTransform(fit, 0, 0, fit, canvasWidth / 2, canvasHeight / 2);
  ctx.fillText(text, 0, 0);
  const alpha = ctx.getImageData(0, 0, canvasWidth, canvasHeight).data;
  const filled = (x, y) => alpha[(y * canvasWidth + x) * 4 + 3] > alphaCut;

  const cellsAt = (step) => {
    const cells = [];
    for (let y = step / 2; y < canvasHeight; y += step) {
      for (let x = step / 2; x < canvasWidth; x += step) if (filled(x | 0, y | 0)) cells.push(x, y);
    }
    return cells;
  };

  let step = canvasHeight / 4;
  let cells = cellsAt(step);
  while (cells.length / 2 < n && step > minStep) {
    step *= 0.9;
    cells = cellsAt(step);
  }
  const total = cells.length / 2;
  if (!total) return null;

  // Keep n cells spread evenly over the lattice (or repeat cells if the word is tiny).
  let [minX, maxX, minY, maxY] = [Infinity, -Infinity, Infinity, -Infinity];
  for (let i = 0; i < total; i += 1) {
    minX = Math.min(minX, cells[i * 2]);
    maxX = Math.max(maxX, cells[i * 2]);
    minY = Math.min(minY, cells[i * 2 + 1]);
    maxY = Math.max(maxY, cells[i * 2 + 1]);
  }
  const width = Math.max(1, maxX - minX);
  const points = new Float32Array(n * 2);
  for (let i = 0; i < n; i += 1) {
    const k = Math.floor((i * total) / n) % total;
    points[i * 2] = (cells[k * 2] - (minX + maxX) / 2) / width;
    points[i * 2 + 1] = -(cells[k * 2 + 1] - (minY + maxY) / 2) / width;
  }
  return { points, step: step / width };
}
