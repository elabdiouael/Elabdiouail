import { drawWrapped, font } from '@/scene/exhibits/canvasText';

/** Backlit foyer poster listing the cinema's programme. */
export function drawProgramme(ctx, w, h, projects) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#f6efe2');
  g.addColorStop(1, '#eadfca');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const pad = w * 0.085;
  ctx.fillStyle = '#0f4a3a';
  ctx.fillRect(pad, pad, w - pad * 2, h * 0.004);
  ctx.font = font(700, h * 0.066);
  ctx.fillText('Project Cinema', pad, pad + h * 0.085);
  ctx.fillStyle = '#6d6252';
  ctx.font = font(500, h * 0.022);
  ctx.fillText('NOW SHOWING  ·  CONTINUOUS PROGRAMME', pad, pad + h * 0.125);

  const top = pad + h * 0.17;
  const rowH = (h - top - pad * 0.7) / projects.length;
  projects.forEach((p, i) => {
    const y = top + i * rowH;
    ctx.fillStyle = 'rgba(38, 32, 24, 0.18)';
    ctx.fillRect(pad, y, w - pad * 2, 2);
    ctx.fillStyle = '#b08a52';
    ctx.font = font(700, rowH * 0.3);
    ctx.fillText(String(i + 1), pad, y + rowH * 0.46);
    ctx.fillStyle = '#231d15';
    ctx.font = font(700, rowH * 0.235);
    ctx.fillText(p.title, pad + w * 0.075, y + rowH * 0.4);
    ctx.fillStyle = '#6d6252';
    ctx.font = font(400, rowH * 0.165);
    drawWrapped(ctx, `${p.year}  ·  ${p.techStack.slice(0, 3).join(', ')}`, pad + w * 0.075, y + rowH * 0.68, w * 0.72, rowH * 0.2, 1);
  });
}
