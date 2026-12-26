import { CINEMA } from '@/config/cinema.config';
import { DETAILS } from '@/config/details.config';
import { FURNITURE } from '@/config/furniture.config';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { PROJECTS } from '@/data/exhibitRegistry';
import { clampWalkableXZ, floorHeightAt } from '@/lib/walkableArea';
import { buildSeatLayout, SEAT_ROT_Y } from '@/scene/cinema/geometry/seatLayout';
import { carpetSeat } from '@/scene/carpet/carpetSeat';
import { zoneAt } from '@/scene/visibility/zoneGraph';

const { seat: S } = VISITOR_CONFIG;

/**
 * Seat anchors: every sofa / armchair / lounge chair of furniture.config plus the
 * cinema recliners and the flying carpet become { id, point, facingYaw, exit, floorY, context }. Models
 * face +Z at rotY 0, so the camera yaw that looks the same way is rotY + PI.
 */
function buildSeat(m) {
  const fx = Math.sin(m.rotY);
  const fz = Math.cos(m.rotY);
  const off = S.forwardOffset[m.slot] ?? 0;
  const out = m.exitDistance ?? S.exitDistance;
  const [px, floorY, pz] = m.pos;
  const x = px + fx * off;
  const z = pz + fz * off;
  const [ex, ez] = clampWalkableXZ(px + fx * out, pz + fz * out);
  const zone = zoneAt(x, z);
  return {
    id: `seat-${m.key}`,
    slot: m.slot,
    point: [x, floorY + VISITOR_CONFIG.eye.seat, z],
    center: [px, floorY + m.height * 0.5, pz],
    facingYaw: m.rotY + Math.PI,
    exit: [ex, floorHeightAt(ex, ez), ez],
    zone,
    context: S.zoneContext[zone] || 'lounge',
  };
}

const RECLINERS = buildSeatLayout().map((s) => ({
  key: s.key, slot: 'recliner', pos: [s.x, s.y, s.z], rotY: SEAT_ROT_Y, height: CINEMA.seats.size.height, exitDistance: CINEMA.seats.exitDistance,
}));

export const SEATS = [...FURNITURE.models.filter((m) => S.slots.includes(m.slot)), ...RECLINERS].map(buildSeat).concat(carpetSeat);
const BY_ID = new Map(SEATS.map((s) => [s.id, s]));

export const getSeat = (id) => (id && BY_ID.get(id)) || null;

/** The hero screen's programme: every mounted project, in museum order. */
export const CINEMA_PROJECTS = PROJECTS;

/** Center of the picture every recliner looks at. */
export const STAGE_CENTER = [CINEMA.screen.x, CINEMA.screen.y, PROJECTS.find((p) => p.hero)?.position[2] ?? 0];

/** What the head turns to while sitting down: the film, or the tea being poured. null = straight ahead. */
export function seatSight(seat) {
  if (seat.context === 'cinema') return STAGE_CENTER;
  if (seat.zone !== 'lounge') return null;
  const [x, y, z] = DETAILS.tea.position;
  return [x, y + DETAILS.tea.pour.height, z];
}
