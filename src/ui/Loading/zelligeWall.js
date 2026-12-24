import { ZELLIGE } from '@/config/zellige.config';
import { mosaicTiles } from '@/lib/zellige';
import { createTileSprites, tileShape, tracePath } from './tileSprites';

const { wall, fill } = ZELLIGE;
const easeOut = (t) => 1 - (1 - t) ** 3;

/**
 * The mosaic wall on two canvases (the two door leaves). Tiles are laid in a spiral
 * around the plaque. A settling tile only ever grows, so nothing is erased or redrawn:
 * one frame costs a handful of drawImage calls, even on a very slow machine.
 */
export function createZelligeWall([left, right], { width, height, hole }) {
  const ratio = Math.min(window.devicePixelRatio || 1, wall.maxPixelRatio);
  const cell = Math.min(wall.maxCell, Math.max(wall.minCell, width / wall.columns));
  const px = cell * ratio;
  const sprite = createTileSprites(px);
  const leaves = [left, right].map((canvas, side) => {
    canvas.width = Math.ceil((width / 2) * ratio);
    canvas.height = Math.ceil(height * ratio);
    const ctx = canvas.getContext('2d', { alpha: false });
    ctx.fillStyle = wall.colors.grout;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(side ? 0 : canvas.width, canvas.height / 2);
    return { ctx, side };
  });

  const reach = { x: width / 2 / cell + 0.6, y: height / 2 / cell + 0.6 };
  /** 0 inside the plaque, growing outwards: the spiral starts at its edge. */
  const outside = (t) => Math.max(0, Math.hypot(Math.max(0, Math.abs(t.x) * cell - hole.width / 2), Math.max(0, Math.abs(t.y) * cell - hole.height / 2)) / cell);
  const tiles = mosaicTiles(Math.ceil(reach.x), Math.ceil(reach.y), wall.rings)
    .filter((t) => Math.abs(t.x) < reach.x && Math.abs(t.y) < reach.y)
    .map((t) => ({ ...t, order: Math.ceil(outside(t)) * 10 + (Math.atan2(t.y, t.x) + Math.PI) / (Math.PI * 2) }))
    .sort((a, b) => a.order - b.order);

  const draw = (t, scale) => leaves.forEach(({ ctx, side }) => {
    if (side ? t.x < -0.6 : t.x > 0.6) return;
    const image = sprite(t);
    const size = image.width * scale;
    ctx.drawImage(image, t.x * px - size / 2, t.y * px - size / 2, size, size);
  });

  leaves.forEach(({ ctx }) => {
    ctx.strokeStyle = wall.engraving;
    ctx.lineWidth = ratio;
    tiles.forEach((t) => {
      ctx.save();
      ctx.translate(t.x * px, t.y * px);
      tracePath(ctx, tileShape(t.type), px * fill);
      ctx.stroke();
      ctx.restore();
    });
  });

  const hidden = tiles.findIndex((t) => t.order >= 10);
  tiles.slice(0, hidden).forEach((t) => draw(t, 1));
  const settling = [];
  let laid = hidden;

  return {
    /** Lays the wall up to `share` (0..1). Returns where the newest tile is, seen from the center. */
    step(share, delta, instant) {
      const goal = hidden + Math.round((tiles.length - hidden) * share);
      for (; laid < goal; laid += 1) settling.push({ tile: tiles[laid], t: instant ? 1 : 0 });
      for (let i = settling.length - 1; i >= 0; i -= 1) {
        const s = settling[i];
        s.t = Math.min(1, s.t + delta / wall.settleSeconds);
        draw(s.tile, easeOut(s.t));
        if (s.t >= 1) settling.splice(i, 1);
      }
      const last = tiles[Math.min(laid, tiles.length - 1)];
      return { angle: Math.atan2(last.y, last.x), radius: Math.hypot(last.x, last.y) * cell, done: laid >= tiles.length && !settling.length };
    },
  };
}
