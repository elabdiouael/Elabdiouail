import { CAREER_WALL } from '@/config/career.config';
import { MUSEUM } from '@/config/museum.config';
import { CAREER } from '@/data/museumContent';

const { depth, side, spacing, niche, wall } = CAREER_WALL;
const run = MUSEUM.walls.find((w) => w.id === wall);

/** The finished wall behind, and the face of the earth wall in front of it (x). */
export const CAREER_BACK = run.at + side * (MUSEUM.wallThickness / 2);
export const CAREER_FACE = CAREER_BACK + side * depth;

/** Ends of the wall: it closes against the rooms' end walls (z). */
export const CAREER_ENDS = [run.from + MUSEUM.wallThickness / 2, run.to - MUSEUM.wallThickness / 2];

/** Meters between two niches: closer together when more steps have to share the wall. */
export const CAREER_PITCH = Math.min(spacing, (CAREER_ENDS[1] - CAREER_ENDS[0]) / CAREER.length);

/** Middle of the row: the room's axis (z = 0), or as close to it as a longer row allows. */
const half = (CAREER.length * CAREER_PITCH) / 2;
const middle = Math.min(CAREER_ENDS[1] - half, Math.max(CAREER_ENDS[0] + half, 0));

/** One niche per career step, first step on the left of a visitor facing the wall (+z → -z). */
export const CAREER_NICHES = CAREER.map((step, i) => {
  const z = middle + ((CAREER.length - 1) / 2 - i) * CAREER_PITCH;
  return { id: step.id, z, from: z - niche.width / 2, to: z + niche.width / 2 };
});

/** Turns an object that looks toward +z so that it looks into the room. */
export const CAREER_TURN = side * (Math.PI / 2);
