import { PLAYER_CONFIG } from '@/config/player.config';
import { getExhibitById } from '@/data/exhibitRegistry';
import { ROOM_LABELS } from '@/data/robot/places';
import { getExhibitViewpoint } from '@/lib/getExhibitViewpoint';
import { openSpot } from './planWalk';

/** How far in front of you a room is "looked at" when there is no exhibit to show. */
const ROOM_VIEW = 3;

/** "KyntusOS / Nexus" → "KyntusOS"; a career plaque goes by its employer. */
export const shortName = (exhibit) => (exhibit.kind === 'timeline' ? exhibit.org : exhibit.title).split(/ [/(]/)[0];

/**
 * 'visit:diagblood' or 'room:cinema' → where to stand and what to look at:
 * { code, type, target, x, z, look: { x, y, z } }, or null when it is not in the museum.
 */
export function destinationOf(code) {
  const [type, target] = code.split(':');
  if (type === 'room') {
    const room = PLAYER_CONFIG.teleports[target];
    if (!room) return null;
    const [x, , z] = room.pos;
    return { code, type, target, x, z, look: { x: x - Math.sin(room.yaw) * ROOM_VIEW, y: null, z: z - Math.cos(room.yaw) * ROOM_VIEW } };
  }
  const exhibit = getExhibitById(target);
  if (!exhibit) return null;
  const { position, target: { x, y, z } } = getExhibitViewpoint(exhibit);
  return { code, type, target, ...openSpot(position), look: { x, y, z } };
}

export function destinationName({ type, target }, language) {
  return type === 'room' ? ROOM_LABELS[target][language] ?? ROOM_LABELS[target].en : shortName(getExhibitById(target));
}
