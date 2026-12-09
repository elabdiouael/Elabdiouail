import { drawWrapped, font } from '@/scene/exhibits/canvasText';

/** Museum wall label: title, year · role, tech stack — printed on warm white. */
export function drawStationPlaque(ctx, w, h, exhibit) {
  ctx.fillStyle = '#f5f2ec';
  ctx.fillRect(0, 0, w, h);
  const pad = w * 0.08;
  ctx.fillStyle = exhibit.accentColor;
  ctx.fillRect(pad, pad, w * 0.08, 6);
  ctx.fillStyle = '#1c1d20';
  ctx.font = font(700, h * 0.1);
  let y = drawWrapped(ctx, exhibit.title, pad, pad + h * 0.17, w - pad * 2, h * 0.11, 2);
  ctx.fillStyle = '#55585e';
  ctx.font = font(500, h * 0.055);
  ctx.fillText(`${exhibit.year} · ${exhibit.role}`, pad, y + h * 0.04);
  ctx.font = font(400, h * 0.05);
  y = drawWrapped(ctx, exhibit.subtitle, pad, y + h * 0.14, w - pad * 2, h * 0.07, 3);
  ctx.fillStyle = '#1c1d20';
  ctx.font = font(600, h * 0.045);
  drawWrapped(ctx, exhibit.techStack.join('  ·  '), pad, h - pad - h * 0.07, w - pad * 2, h * 0.06, 2);
  ctx.fillStyle = '#8a8d93';
  ctx.font = font(500, h * 0.04);
  ctx.fillText('Press E to inspect', pad, h - pad * 0.6);
}
