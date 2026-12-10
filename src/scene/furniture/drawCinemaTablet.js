import { font } from '@/scene/exhibits/canvasText';

/** "Now showing" control-tablet UI: dark glass UI listing the cinema programme. */
export function drawCinemaTablet(ctx, w, h, projects) {
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#11151c');
  g.addColorStop(1, '#0a0c10');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const pad = w * 0.06;
  ctx.fillStyle = '#7fd1b0';
  ctx.font = font(600, h * 0.05);
  ctx.textBaseline = 'top';
  ctx.fillText('PROJECT CINEMA · NOW SHOWING', pad, pad);
  const rowH = (h - pad * 3 - h * 0.06) / projects.length;
  projects.forEach((p, i) => {
    const y = pad * 2 + h * 0.05 + i * rowH;
    ctx.fillStyle = i === 0 ? 'rgba(30, 58, 138, 0.55)' : 'rgba(255, 255, 255, 0.04)';
    ctx.fillRect(pad, y, w - pad * 2, rowH - h * 0.012);
    ctx.fillStyle = '#e8ecf2';
    ctx.font = font(600, rowH * 0.34);
    ctx.fillText(p.title, pad * 1.4, y + rowH * 0.12);
    ctx.fillStyle = '#8f9aab';
    ctx.font = font(400, rowH * 0.24);
    ctx.fillText(`${p.year} · ${p.techStack.slice(0, 3).join(' · ')}`, pad * 1.4, y + rowH * 0.54);
  });
}
