import { CAREER_WALL } from '@/config/career.config';
import { font } from '@/scene/exhibits/canvasText';

const { atlas, rail, year } = CAREER_WALL;
const PAPER = '#fbf8f1';
const INK = '#1b1c1f';
const MUTED = '#5c5f66';

const railH = Math.round((atlas.width * rail.print.height) / rail.print.width);
const yearW = Math.floor(atlas.width / atlas.years);
const yearH = Math.round((yearW * year.height) / year.width);

/** Where the prints of step `i` lie in the picture, in pixels: { rail, year } = [x, y, w, h]. */
export const atlasRects = (i, count) => ({
  rail: [0, i * (railH + atlas.gap), atlas.width, railH],
  year: [(i % atlas.years) * yearW, count * (railH + atlas.gap) + Math.floor(i / atlas.years) * yearH, yearW, yearH],
});

export const atlasHeight = (count) => count * (railH + atlas.gap) + Math.ceil(count / atlas.years) * yearH;

/** Largest size up to `size` at which `text` fits in `width`. */
function fitted(ctx, weight, size, text, width) {
  ctx.font = font(weight, size);
  const real = ctx.measureText(text).width;
  return font(weight, real > width ? (size * width) / real : size);
}

function drawRail(ctx, [x, y, w, h], step, accent) {
  const pad = h * 0.17;
  ctx.fillStyle = PAPER;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = accent;
  ctx.fillRect(x, y, h * 0.05, h);
  ctx.fillStyle = INK;
  ctx.font = fitted(ctx, 700, h * 0.25, step.role, w - pad * 2.4);
  ctx.fillText(step.role, x + pad * 1.4, y + h * 0.36);
  ctx.fillStyle = accent;
  ctx.font = font(600, h * 0.18);
  ctx.fillText(step.period, x + pad * 1.4, y + h * 0.61);
  const after = ctx.measureText(`${step.period}   `).width;
  ctx.fillStyle = MUTED;
  ctx.fillText(step.org, x + pad * 1.4 + after, y + h * 0.61);
  const work = step.highlights[0];
  ctx.font = fitted(ctx, 400, h * 0.155, work, w - pad * 2.4);
  ctx.fillText(work, x + pad * 1.4, y + h * 0.84);
}

/** Every rail and every year of the career wall in one picture. */
export function drawCareerAtlas(ctx, w, h, { steps, colors }) {
  ctx.clearRect(0, 0, w, h);
  steps.forEach((step, i) => {
    const rects = atlasRects(i, steps.length);
    drawRail(ctx, rects.rail, step, i === steps.length - 1 ? colors.accentEmerald : colors.accentBlue);
    const [x, y, yw, yh] = rects.year;
    ctx.fillStyle = year.ink;
    ctx.textAlign = 'center';
    ctx.font = font(700, yh * 0.92);
    ctx.fillText(step.period.split(' ')[0], x + yw / 2, y + yh * 0.83, yw * 0.96);
    ctx.textAlign = 'left';
  });
}
