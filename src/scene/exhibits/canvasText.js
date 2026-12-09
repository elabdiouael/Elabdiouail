/** Small 2D-canvas typography helpers shared by every exhibit texture. */
export const FONT_STACK = '"Helvetica Neue", Inter, "Segoe UI", system-ui, sans-serif';

export const font = (weight, size) => `${weight} ${Math.round(size)}px ${FONT_STACK}`;

/** Greedy word wrap; returns the lines that fit `maxWidth` with the current ctx.font. */
export function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let line = '';
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines;
}

/** Draws wrapped text and returns the y below the last line. */
export function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, maxLines = Infinity) {
  const lines = wrapText(ctx, text, maxWidth).slice(0, maxLines);
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
  return y + lines.length * lineHeight;
}

/** Row of rounded "pill" badges; returns the y below the row(s). */
export function drawBadges(ctx, items, x, y, maxWidth, { height, padX, gap, fill, stroke, color, size }) {
  ctx.font = font(600, size);
  let cx = x;
  let cy = y;
  items.forEach((label) => {
    const w = ctx.measureText(label).width + padX * 2;
    if (cx + w > x + maxWidth) {
      cx = x;
      cy += height + gap;
    }
    ctx.beginPath();
    ctx.roundRect(cx, cy, w, height, height / 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.fillStyle = color;
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx + padX, cy + height / 2 + 1);
    ctx.textBaseline = 'alphabetic';
    cx += w + gap;
  });
  return cy + height;
}
