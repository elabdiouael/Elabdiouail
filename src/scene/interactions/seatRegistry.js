import { FURNITURE } from '@/config/furniture.config';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { PROJECTS } from '@/data/exhibitRegistry';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { clampWalkableXZ } from '@/lib/walkableArea';

const { seat: S } = VISITOR_CONFIG;

/**
 * Seat anchors built from furniture.config: every sofa / armchair / lounge
 * chair becomes { id, point, facingYaw, exit, context }. Scans face +Z at
 * rotY 0, so the camera yaw that looks the same way is rotY + PI.
 */
function buildSeat(m) {
  const fx = Math.sin(m.rotY);
  const fz = Math.cos(m.rotY);
  const off = S.forwardOffset[m.slot] ?? 0;
  const x = m.pos[0] + fx * off;
  const z = m.pos[2] + fz * off;
  const [ex, ez] = clampWalkableXZ(m.pos[0] + fx * S.exitDistance, m.pos[2] + fz * S.exitDistance);
  const zone = zoneAt(x, z);
  return {
    id: `seat-${m.key}`,
    slot: m.slot,
    point: [x, VISITOR_CONFIG.eye.seat, z],
    center: [m.pos[0], m.height * 0.5, m.pos[2]],
    facingYaw: m.rotY + Math.PI,
    exit: [ex, ez],
    zone,
    context: S.zoneContext[zone] || 'lounge',
  };
}

const LOUNGE_SEATS = FURNITURE.cinemaLounge.seats.map((s) => ({
  ...s,
  slot: 'modularSofa',
  height: FURNITURE.cinemaLounge.backHeight,
}));

export const SEATS = [...FURNITURE.models.filter((m) => S.slots.includes(m.slot)), ...LOUNGE_SEATS].map(buildSeat);
const BY_ID = new Map(SEATS.map((s) => [s.id, s]));

export const getSeat = (id) => (id && BY_ID.get(id)) || null;

/** Project screens a cinema seat can cycle through (all live in the cinema wing). */
export const CINEMA_PROJECTS = PROJECTS;

/** The project a seat faces most directly: the default cinema target. */
export function facedProjectIndex(seat) {
  const fx = -Math.sin(seat.facingYaw);
  const fz = -Math.cos(seat.facingYaw);
  let best = 0;
  let bestScore = -Infinity;
  CINEMA_PROJECTS.forEach((p, i) => {
    const dx = p.position[0] - seat.point[0];
    const dz = p.position[2] - seat.point[2];
    const score = (dx * fx + dz * fz) / Math.max(0.1, Math.hypot(dx, dz));
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  });
  return best;
}

/** Project screens visible from a seat within its head-turn limit, nearest first. */
export function seatProjects(seat) {
  return CINEMA_PROJECTS.map((p, i) => {
    const dx = p.position[0] - seat.point[0];
    const dz = p.position[2] - seat.point[2];
    const rel = Math.atan2(Math.sin(Math.atan2(-dx, -dz) - seat.facingYaw), Math.cos(Math.atan2(-dx, -dz) - seat.facingYaw));
    return { i, rel, dist: Math.hypot(dx, dz) };
  })
    .filter((p) => Math.abs(p.rel) <= S.yawLimit * 0.9 && p.dist <= S.maxProjectDistance)
    .sort((a, b) => b.rel - a.rel)
    .map((p) => p.i);
}
