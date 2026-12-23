import { CINEMA } from '@/config/cinema.config';

const COLUMNS = 'ABCDEFGH';

/** Every recliner: { key, x, y, z, row, col } — `y` = platform height under it. */
export function buildSeatLayout() {
  const { seats: s } = CINEMA;
  return s.rows.flatMap((row, r) =>
    Array.from({ length: s.perRow }, (_, c) => ({
      key: `recliner${r + 1}${COLUMNS[c]}`,
      x: s.centerX + (c - (s.perRow - 1) / 2) * s.pitch,
      y: row.y,
      z: row.z,
      row: r,
      col: c,
    })),
  );
}

/** Seats face the screen (−Z); the recliner geometry faces +Z. */
export const SEAT_ROT_Y = Math.PI;
