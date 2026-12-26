import { MUSEUM } from '@/config/museum.config';
import { CAREER_FACE } from '@/data/careerNiches';

const HALF_WALL = MUSEUM.wallThickness / 2;

/** Floor of every room between the faces of its walls: { x: [min, max], z: [min, max] }. */
export const ROOM_FLOORS = Object.fromEntries(
  Object.entries(MUSEUM.zones).map(([name, zone]) => {
    const inside = ([a, b]) => [a + HALF_WALL, b - HALF_WALL];
    const x = inside(zone.x);
    // The career wall stands in the room.
    return [name, { x: name === 'wingA' ? [CAREER_FACE, x[1]] : x, z: inside(zone.z) }];
  }),
);
