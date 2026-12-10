import { font } from '@/scene/exhibits/canvasText';

/** Visitor Terminal idle screen: museum map entries + "[E] open" hint. */
export function drawTerminal(ctx, w, h, { rooms, accent }) {
  ctx.fillStyle = '#0d1117';
  ctx.fillRect(0, 0, w, h);
  const pad = w * 0.06;
  ctx.textBaseline = 'top';
  ctx.fillStyle = accent;
  ctx.font = font(600, h * 0.055);
  ctx.fillText('VISITOR TERMINAL', pad, pad);
  ctx.fillStyle = '#eef2f7';
  ctx.font = font(700, h * 0.1);
  ctx.fillText('Welcome to the Gallery', pad, pad + h * 0.1);
  const rowH = h * 0.1;
  rooms.forEach((r, i) => {
    const y = pad + h * 0.3 + i * rowH;
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.fillRect(pad, y, w - pad * 2, rowH - h * 0.015);
    ctx.fillStyle = '#c9d2de';
    ctx.font = font(500, rowH * 0.42);
    ctx.fillText(r, pad * 1.4, y + rowH * 0.22);
  });
  ctx.fillStyle = accent;
  ctx.font = font(600, h * 0.05);
  ctx.fillText('Press E to open', pad, h - pad - h * 0.05);
}
