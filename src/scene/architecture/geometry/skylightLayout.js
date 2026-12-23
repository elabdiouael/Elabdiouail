import { MUSEUM } from '@/config/museum.config';

const BAR = 0.05;
const GRID_PITCH = 1.5;

/**
 * Steel grid + baffles of one skylight as world-space boxes { pos, size }, with the
 * glass plane's center and [width, depth]. Pure: shared by the renderer and the bake.
 */
export function buildSkylightParts({ zone, x, z, wellDepth, baffles: b }) {
  const w = x[1] - x[0];
  const d = z[1] - z[0];
  const center = [(x[0] + x[1]) / 2, MUSEUM.zones[zone].h + wellDepth, (z[0] + z[1]) / 2];
  const at = (ox, oy, oz) => [center[0] + ox, center[1] + oy, center[2] + oz];
  const parts = [];
  const bars = Math.max(2, Math.round(d / GRID_PITCH));
  for (let i = 1; i < bars; i += 1) parts.push({ pos: at(0, -0.04, -d / 2 + (d * i) / bars), size: [w, 0.08, BAR] });
  if (w > GRID_PITCH) parts.push({ pos: at(0, -0.04, 0), size: [BAR, 0.08, d] });

  const alongX = b.along === 'x';
  const span = alongX ? w : d;
  const n = Math.floor(span / b.pitch);
  for (let i = 1; i < n; i += 1) {
    const o = -span / 2 + i * b.pitch;
    parts.push({
      pos: alongX ? at(o, -0.08 - b.depth / 2, 0) : at(0, -0.08 - b.depth / 2, o),
      size: alongX ? [b.thickness, b.depth, d - 0.02] : [w - 0.02, b.depth, b.thickness],
    });
  }
  return { center, size: [w, d], parts };
}
