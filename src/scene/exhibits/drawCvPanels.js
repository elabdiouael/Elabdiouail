import { drawBadges, drawWrapped, font } from '@/scene/exhibits/canvasText';

const INK = '#1b1c1f';
const MUTED = '#5c5f66';

/** Large typographic biography header printed on a matte white acrylic panel. */
export function drawCvHeader(ctx, w, h, { profile, accent }) {
  ctx.fillStyle = '#f7f6f3';
  ctx.fillRect(0, 0, w, h);
  const pad = w * 0.05;
  ctx.fillStyle = accent;
  ctx.fillRect(pad, pad, w * 0.04, h * 0.012);
  ctx.fillStyle = MUTED;
  ctx.font = font(600, h * 0.045);
  ctx.fillText('ABOUT & CAREER  ·  WING A', pad, pad + h * 0.1);
  ctx.fillStyle = INK;
  ctx.font = font(700, h * 0.2);
  ctx.fillText(profile.name, pad, pad + h * 0.32);
  ctx.font = font(400, h * 0.075);
  ctx.fillStyle = accent;
  ctx.fillText(profile.title, pad, pad + h * 0.45);
  ctx.fillStyle = INK;
  ctx.font = font(400, h * 0.05);
  drawWrapped(ctx, profile.summary, pad, pad + h * 0.6, w * 0.62, h * 0.07, 4);
  ctx.fillStyle = MUTED;
  ctx.font = font(500, h * 0.042);
  ctx.textAlign = 'right';
  ctx.fillText(profile.location, w - pad, pad + h * 0.6);
  ctx.fillText(profile.availability, w - pad, pad + h * 0.67);
  ctx.fillText('E — open full CV · Download PDF', w - pad, h - pad);
  ctx.textAlign = 'left';
}

/** Backlit career timeline light-box: period, role, organisation, highlights, stack. */
export function drawTimelinePlaque(ctx, w, h, { entry, accent, index, total }) {
  ctx.fillStyle = '#fbfaf7';
  ctx.fillRect(0, 0, w, h);
  const pad = w * 0.09;
  ctx.fillStyle = MUTED;
  ctx.font = font(600, w * 0.045);
  ctx.fillText(`${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}  ·  ${entry.kind.toUpperCase()}`, pad, pad + w * 0.05);
  ctx.fillStyle = accent;
  ctx.font = font(700, w * 0.1);
  ctx.fillText(entry.period, pad, pad + w * 0.2);
  ctx.fillStyle = INK;
  ctx.font = font(700, w * 0.068);
  let y = drawWrapped(ctx, entry.role, pad, pad + w * 0.34, w - pad * 2, w * 0.08, 3);
  ctx.fillStyle = MUTED;
  ctx.font = font(500, w * 0.05);
  ctx.fillText(entry.org, pad, y + w * 0.02);
  ctx.fillStyle = INK;
  ctx.font = font(400, w * 0.047);
  y += w * 0.12;
  entry.highlights.forEach((hl) => {
    ctx.fillText('—', pad, y);
    y = drawWrapped(ctx, hl, pad + w * 0.07, y, w - pad * 2 - w * 0.07, w * 0.062, 3) + w * 0.03;
  });
  drawBadges(ctx, entry.stack, pad, h - pad - w * 0.2, w - pad * 2, {
    height: w * 0.075, padX: w * 0.03, gap: w * 0.02, fill: null, stroke: 'rgba(27,28,31,0.35)', color: INK, size: w * 0.038,
  });
}

/** Skills & architecture pillars printed on the pedestal's illuminated top. */
export function drawSkills(ctx, w, h, { pillars, accent }) {
  ctx.fillStyle = '#0f141c';
  ctx.fillRect(0, 0, w, h);
  const pad = w * 0.04;
  ctx.fillStyle = '#e9eef7';
  ctx.font = font(700, h * 0.09);
  ctx.fillText('Skills & Architecture', pad, pad + h * 0.1);
  const colW = (w - pad * 2) / pillars.length;
  pillars.forEach((p, i) => {
    const x = pad + i * colW;
    ctx.fillStyle = accent;
    ctx.fillRect(x, h * 0.3, colW * 0.82, 5);
    ctx.fillStyle = '#e9eef7';
    ctx.font = font(700, h * 0.066);
    drawWrapped(ctx, p.label, x, h * 0.4, colW * 0.88, h * 0.075, 2);
    ctx.fillStyle = 'rgba(233,238,247,0.72)';
    ctx.font = font(400, h * 0.062);
    drawWrapped(ctx, p.items.join(' · '), x, h * 0.56, colW * 0.88, h * 0.095, 5);
  });
}

/** Engraved-look name & tour prompt on the reception monolith's front face. */
export function drawReception(ctx, w, h, { profile }) {
  ctx.clearRect(0, 0, w, h);
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(32, 30, 27, 0.9)';
  ctx.font = font(700, h * 0.22);
  ctx.fillText(profile.name.toUpperCase(), w / 2, h * 0.36);
  ctx.fillStyle = 'rgba(32, 30, 27, 0.72)';
  ctx.font = font(400, h * 0.1);
  ctx.fillText(profile.title, w / 2, h * 0.56);
  ctx.fillStyle = 'rgba(32, 30, 27, 0.6)';
  ctx.font = font(600, h * 0.075);
  ctx.fillText('Press T — Start Guided Tour   ·   E — Inspect', w / 2, h * 0.82);
  ctx.textAlign = 'left';
}

/** Brushed-metal call-to-action plaque under the CV signage. */
export function drawCvCta(ctx, w, h, { accent }) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#d9d4ca');
  g.addColorStop(1, '#b9b3a8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = accent;
  ctx.fillRect(h * 0.28, h * 0.28, h * 0.44, h * 0.44);
  ctx.fillStyle = '#ffffff';
  ctx.font = font(700, h * 0.3);
  ctx.textAlign = 'center';
  ctx.fillText('E', h * 0.5, h * 0.6);
  ctx.textAlign = 'left';
  ctx.fillStyle = INK;
  ctx.font = font(600, h * 0.3);
  ctx.fillText('Open full CV  ·  Download PDF', h * 0.95, h * 0.6);
}
