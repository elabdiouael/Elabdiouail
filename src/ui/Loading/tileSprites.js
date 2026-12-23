import { ZELLIGE } from '@/config/zellige.config';
import { crossPoints, starPoints } from '@/lib/zellige';

const { colors, wall, fill } = ZELLIGE;

export function tracePath(ctx, points, scale) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x * scale, y * scale) : ctx.moveTo(x * scale, y * scale)));
  ctx.closePath();
}

const SHAPES = { star: starPoints(), cross: crossPoints() };
export const tileShape = (type) => SHAPES[type];

/** One glazed tile drawn once: flat colour, a slightly lighter upper edge, a darker foot. */
function drawSprite(type, color, shade, px) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = Math.ceil(px * 1.1);
  const ctx = canvas.getContext('2d');
  ctx.translate(canvas.width / 2, canvas.height / 2);
  tracePath(ctx, SHAPES[type], px * fill);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.clip();
  const light = (shade - 0.5) * 2 * wall.shadeSpread;
  ctx.fillStyle = light > 0 ? `rgba(255,255,255,${light})` : `rgba(0,0,0,${-light})`;
  ctx.fillRect(-px, -px, px * 2, px * 2);
  const glaze = ctx.createLinearGradient(-px / 3, -px / 2, px / 4, px / 2);
  glaze.addColorStop(0, 'rgba(255,255,255,0.2)');
  glaze.addColorStop(0.45, 'rgba(255,255,255,0)');
  glaze.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.fillStyle = glaze;
  ctx.fillRect(-px, -px, px * 2, px * 2);
  return canvas;
}

/** Cache of tile pictures at `px` device pixels per cell: (tile) → canvas. */
export function createTileSprites(px) {
  const cache = new Map();
  return ({ type, color, shade }) => {
    const step = Math.min(wall.shades - 1, Math.floor(shade * wall.shades));
    const key = `${type}-${color}-${step}`;
    if (!cache.has(key)) cache.set(key, drawSprite(type, colors[color], step / (wall.shades - 1), px));
    return cache.get(key);
  };
}
