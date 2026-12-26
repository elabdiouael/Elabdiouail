import { CAREER_WALL } from '@/config/career.config';
import { MUSEUM } from '@/config/museum.config';
import { CAREER_BACK, CAREER_ENDS, CAREER_FACE, CAREER_NICHES } from '@/data/careerNiches';

const X = [1, 0, 0];

/** A piece of the face between two heights and two places along the wall. */
const face = (builder, x, [z0, z1], [y0, y1]) => builder.addQuad([[x, y0, z1], [x, y0, z0], [x, y1, z0], [x, y1, z1]], X);

/** The hollow of one niche: earth on its cheeks, white plaster behind, under and above the object. */
function hollow({ earth, plaster }, { from: z0, to: z1 }) {
  const { y: [y0, y1], depth } = CAREER_WALL.niche;
  const x1 = CAREER_FACE;
  const x0 = x1 - depth;
  face(plaster, x0, [z0, z1], [y0, y1]);
  plaster.addQuad([[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]], [0, 1, 0]);
  plaster.addQuad([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, -1, 0]);
  earth.addQuad([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, 1]);
  earth.addQuad([[x1, y0, z1], [x0, y0, z1], [x0, y1, z1], [x1, y1, z1]], [0, 0, -1]);
}

/**
 * Adds the deep career wall to the shell builders and returns its collider. The face is cut in
 * columns, one per niche and one per pier, so no edge meets the middle of another.
 */
export function addCareerWall(builders, reveal) {
  const { niche } = CAREER_WALL;
  const { height, depth: gap } = MUSEUM.reveal;
  const top = MUSEUM.wingHeight;
  const [start, end] = CAREER_ENDS;
  let cursor = start;
  [...CAREER_NICHES].sort((a, b) => a.z - b.z).forEach((n) => {
    face(builders.earth, CAREER_FACE, [cursor, n.from], [height, top]);
    face(builders.earth, CAREER_FACE, [n.from, n.to], [height, niche.y[0]]);
    face(builders.earth, CAREER_FACE, [n.from, n.to], [niche.y[1], top]);
    hollow(builders, n);
    cursor = n.to;
  });
  face(builders.earth, CAREER_FACE, [cursor, end], [height, top]);
  face(reveal, CAREER_FACE - gap, [start, end], [0, height]);

  return {
    key: 'career-wall',
    position: [(CAREER_BACK + CAREER_FACE) / 2, top / 2, (start + end) / 2],
    halfExtents: [Math.abs(CAREER_FACE - CAREER_BACK) / 2, top / 2, (end - start) / 2],
  };
}
