import { drawBadges, drawWrapped, font } from '@/scene/exhibits/canvasText';

const fract = (v) => v - Math.floor(v);
const seeded = (i, s) => fract(Math.sin(i * 91.7 + s * 47.3) * 15731.743);

/** Scrolling "live code" columns + blueprint grid behind the title card. */
function drawMotionLayer(ctx, w, h, t, accent) {
  ctx.strokeStyle = 'rgba(148, 178, 230, 0.07)';
  ctx.lineWidth = 1;
  const grid = 48;
  const off = (t * 12) % grid;
  for (let x = -grid + off; x < w; x += grid) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = off; y < h; y += grid) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  const colX = w * 0.6;
  for (let i = 0; i < 26; i += 1) {
    const y = ((i * 30 - t * 38) % (h + 60) + h + 60) % (h + 60) - 30;
    const indent = Math.floor(seeded(i, 1) * 4) * 22;
    const len = 80 + seeded(i, 2) * 280;
    ctx.fillStyle = i % 5 === 0 ? `${accent}aa` : 'rgba(170, 190, 225, 0.16)';
    ctx.fillRect(colX + indent, y, len, 8);
  }
}

/**
 * Animated exhibition preview drawn while no MP4 exists for a project:
 * live UI motion, title, role/year, tech badges and a "drop your MP4" badge.
 */
export function drawFallbackScreen(ctx, w, h, exhibit, t) {
  const accent = exhibit.accentColor || '#1E3A8A';
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0b0f17');
  bg.addColorStop(1, '#131c2e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  drawMotionLayer(ctx, w, h, t, accent);

  const pad = w * 0.06;
  ctx.fillStyle = accent;
  ctx.fillRect(pad, pad, 6, h * 0.42);
  ctx.fillStyle = 'rgba(214, 226, 247, 0.7)';
  ctx.font = font(600, h * 0.032);
  ctx.fillText(`PROJECT · ${exhibit.year}`.toUpperCase(), pad + 28, pad + h * 0.04);

  ctx.fillStyle = '#f4f7fc';
  ctx.font = font(700, h * 0.1);
  let y = drawWrapped(ctx, exhibit.title, pad + 28, pad + h * 0.16, w * 0.5, h * 0.11, 2);
  ctx.fillStyle = 'rgba(214, 226, 247, 0.82)';
  ctx.font = font(400, h * 0.04);
  y = drawWrapped(ctx, exhibit.subtitle, pad + 28, y + h * 0.02, w * 0.48, h * 0.055, 3);
  ctx.font = font(500, h * 0.032);
  ctx.fillStyle = 'rgba(214, 226, 247, 0.6)';
  ctx.fillText(exhibit.role, pad + 28, y + h * 0.04);

  drawBadges(ctx, exhibit.techStack, pad + 28, y + h * 0.09, w * 0.5, {
    height: h * 0.06, padX: h * 0.022, gap: h * 0.015, fill: 'rgba(255,255,255,0.06)',
    stroke: 'rgba(255,255,255,0.18)', color: '#e8eefa', size: h * 0.028,
  });

  const badge = '▶  PLAY DEMO — Drop MP4 in /public/assets/videos/';
  ctx.font = font(600, h * 0.026);
  const bw = ctx.measureText(badge).width + h * 0.06;
  const pulse = 0.75 + 0.25 * Math.sin(t * 2.4);
  ctx.globalAlpha = pulse;
  ctx.beginPath();
  ctx.roundRect(w - pad - bw, h - pad - h * 0.07, bw, h * 0.07, h * 0.035);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#ffffff';
  ctx.fillText(badge, w - pad - bw + h * 0.03, h - pad - h * 0.025);

  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, h - 6, w, 6);
  ctx.fillStyle = accent;
  ctx.fillRect(0, h - 6, w * fract(t * 0.08), 6);
}
