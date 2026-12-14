import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';

/**
 * Parametric Moroccan geometry on the unit circle, shared by the SVG drafting
 * lines, the clip-path masks and the WebGL extrusions.
 */

/** Inner radius of the {n/k} star polygon (two overlapping squares = {8/2}). */
export function starInnerRadius(n, k) {
  return Math.cos((Math.PI * k) / n) / Math.cos((Math.PI * (k - 1)) / n);
}

/** Alternating outer / inner vertices of an n-point star, `[x, y][]`, first tip at the top. */
export function starPoints(n = 8, k = 2, r = 1, rotation = 0) {
  const inner = starInnerRadius(n, k) * r;
  const pts = [];
  for (let i = 0; i < n * 2; i += 1) {
    const a = rotation - Math.PI / 2 + (i * Math.PI) / n;
    const rr = i % 2 === 0 ? r : inner;
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  return pts;
}

/** Regular polygon vertices (octagons, squares). */
export function polygonPoints(n, r = 1, rotation = 0) {
  return Array.from({ length: n }, (_, i) => {
    const a = rotation - Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
}

/** SVG path data for a closed point list, scaled and centred. */
export function toPath(points, scale = 1, cx = 0, cy = 0) {
  return `${points.map(([x, y], i) => `${i ? 'L' : 'M'}${(cx + x * scale).toFixed(2)} ${(cy + y * scale).toFixed(2)}`).join(' ')} Z`;
}

/**
 * Qaws (Moroccan arch) outline as a CSS `polygon()`: straight jambs up to the
 * spring line, an elliptical crown above. `scale` grows it from its centre
 * (iris wipes animate between two scales with the same vertex count).
 */
export function archPoints(scale = 1, spring = PORTFOLIO2D_CONFIG.arch.spring) {
  const n = PORTFOLIO2D_CONFIG.arch.segments;
  const cx = 50;
  const cy = 60;
  const pt = (x, y) => `${(cx + (x - cx) * scale).toFixed(2)}% ${(cy + (y - cy) * scale).toFixed(2)}%`;
  const springY = spring * 100;
  const pts = [pt(0, 100), pt(0, springY)];
  for (let i = 1; i < n; i += 1) {
    const a = Math.PI + (i * Math.PI) / n;
    pts.push(pt(50 + Math.cos(a) * 50, springY + Math.sin(a) * springY));
  }
  pts.push(pt(100, springY), pt(100, 100));
  return pts;
}

export function archPolygon(scale = 1, spring) {
  return `polygon(${archPoints(scale, spring).join(', ')})`;
}

/**
 * A full-screen veil with a qaws-shaped hole (even-odd), for iris wipes:
 * animating `scale` 0 → 2.6 opens the arch, 2.6 → 0 closes it. Same vertex
 * count at every scale, so CSS interpolates the clip-path.
 */
export function archHoleClip(scale) {
  const outer = ['50% 130%', '-30% 130%', '-30% -30%', '130% -30%', '130% 130%', '50% 130%'];
  const arch = archPoints(scale);
  const bottom = arch[0].replace(/^[^ ]+/, '50.00%');
  return `polygon(evenodd, ${[...outer, bottom, ...arch, bottom, '50% 130%'].join(', ')})`;
}
