import { font } from '@/scene/exhibits/canvasText';

/** Room sign face: bronze plate, small spaced wing tag, room name and contents line. */
export function drawRoomSign(ctx, w, h, { tag, title, meta, colors }) {
  ctx.fillStyle = colors.plate;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 0.05;
  for (let x = 0; x < w; x += 3) {
    ctx.fillStyle = x % 6 ? '#ffffff' : '#000000';
    ctx.fillRect(x, 0, 1, h);
  }
  ctx.globalAlpha = 1;
  const pad = h * 0.2;
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = `${Math.round(h * 0.03)}px`;
  ctx.fillStyle = colors.accent;
  ctx.font = font(600, h * 0.13);
  ctx.fillText(tag.toUpperCase(), pad, h * 0.24);
  ctx.fillRect(pad, h * 0.36, h * 0.5, Math.max(2, h * 0.012));
  ctx.letterSpacing = `${Math.round(h * 0.008)}px`;
  ctx.fillStyle = colors.text;
  ctx.font = font(300, h * 0.27);
  ctx.fillText(title, pad, h * 0.58);
  ctx.letterSpacing = `${Math.round(h * 0.012)}px`;
  ctx.fillStyle = colors.meta;
  ctx.font = font(500, h * 0.105);
  ctx.fillText(meta.toUpperCase(), pad, h * 0.82);
  ctx.letterSpacing = '0px';
  ctx.textBaseline = 'alphabetic';
}
