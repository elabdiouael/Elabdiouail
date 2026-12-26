'use client';

import { CAREER_WALL } from '@/config/career.config';
import { useFocusRegistration } from '@/scene/exhibits/useFocusRegistration';

const { niche, rail } = CAREER_WALL;
const BOTTOM = rail.y - rail.height / 2;
const HEIGHT = niche.y[1] - BOTTOM;

/** What the visitor aims at to open a career step: its niche and the rail under it (never drawn). */
export function CareerTarget({ exhibit }) {
  const ref = useFocusRegistration(exhibit.id);
  const [x, , z] = exhibit.position;
  return (
    <mesh ref={ref} position={[x, BOTTOM + HEIGHT / 2, z]} rotation={exhibit.rotation} visible={false}>
      <planeGeometry args={[niche.width, HEIGHT]} />
    </mesh>
  );
}
