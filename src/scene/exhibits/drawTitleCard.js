import { drawBadges, drawWrapped, font } from '@/scene/exhibits/canvasText';

const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

/**
 * Opening title card of a project, shown until its MP4 exists: drawn once; the
 * animated motif on the right half is added by the screen shader.
 */
export function drawTitleCard(ctx, w, h, exhibit) {
  const accent = exhibit.accentColor || '#1E3A8A';
  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0, '#0a1020');
  base.addColorStop(0.55, '#101a33');
  base.addColorStop(1, '#0a1322');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  const light = ctx.createRadialGradient(w * 0.76, h * 0.44, 0, w * 0.76, h * 0.44, w * 0.62);
  light.addColorStop(0, rgba(accent, 0.95));
  light.addColorStop(0.45, rgba(accent, 0.42));
  light.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);
  const horizon = ctx.createLinearGradient(0, h * 0.62, 0, h);
  horizon.addColorStop(0, 'rgba(255, 196, 132, 0)');
  horizon.addColorStop(1, 'rgba(255, 196, 132, 0.2)');
  ctx.fillStyle = horizon;
  ctx.fillRect(0, 0, w, h);

  const pad = w * 0.06;
  ctx.fillStyle = 'rgba(226, 234, 250, 0.78)';
  ctx.font = font(600, h * 0.03);
  ctx.fillText(`${exhibit.category ?? 'Project'}  ·  ${exhibit.year}`.toUpperCase(), pad, h * 0.2);
  ctx.fillStyle = '#ffffff';
  ctx.font = font(700, h * 0.108);
  let y = drawWrapped(ctx, exhibit.title, pad, h * 0.335, w * 0.5, h * 0.118, 3);
  ctx.fillStyle = 'rgba(226, 234, 250, 0.9)';
  ctx.font = font(400, h * 0.04);
  y = drawWrapped(ctx, exhibit.subtitle, pad, y + h * 0.005, w * 0.44, h * 0.056, 3);
  ctx.fillStyle = 'rgba(226, 234, 250, 0.66)';
  ctx.font = font(500, h * 0.031);
  ctx.fillText(exhibit.role, pad, y + h * 0.03);
  drawBadges(ctx, exhibit.techStack, pad, h * 0.865, w * 0.86, {
    height: h * 0.058, padX: h * 0.022, gap: h * 0.014, fill: 'rgba(255, 255, 255, 0.09)',
    stroke: 'rgba(255, 255, 255, 0.22)', color: '#f1f5fd', size: h * 0.027,
  });
}
