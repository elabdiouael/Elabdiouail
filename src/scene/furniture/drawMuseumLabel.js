import { font } from '@/scene/exhibits/canvasText';

/** Small museum object label etched on brushed metal: title + provenance line. */
export function drawMuseumLabel(ctx, w, h, { title, meta }) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#c9c4bb');
  g.addColorStop(0.5, '#e4e0d8');
  g.addColorStop(1, '#bdb8ae');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 0.08;
  for (let x = 0; x < w; x += 2) {
    ctx.fillStyle = x % 4 ? '#ffffff' : '#000000';
    ctx.fillRect(x, 0, 1, h);
  }
  ctx.globalAlpha = 1;
  const pad = w * 0.08;
  ctx.fillStyle = '#1d1e21';
  ctx.font = font(700, h * 0.2);
  ctx.fillText(title, pad, pad + h * 0.2);
  ctx.fillStyle = '#4a4b50';
  ctx.font = font(500, h * 0.12);
  ctx.fillText(meta, pad, pad + h * 0.44);
  ctx.fillStyle = '#6b6c70';
  ctx.font = font(500, h * 0.1);
  ctx.fillText('Atrium · Sculpture', pad, h - pad);
}
