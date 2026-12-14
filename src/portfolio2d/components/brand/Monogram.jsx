import { starPoints, toPath } from '@/portfolio2d/components/brand/zellige/geometry';

/** Geometric monogram: an 8-point khatam enclosing the initials' strokes. */
export function Monogram({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d={toPath(starPoints(8, 2, 1), 18, 20, 20)} />
      <path d="M14 14h8M14 20h6M14 26h8M14 14v12" strokeLinecap="round" />
      <path d="M23 26l3.5-12 3.5 12M24.4 21.5h4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
