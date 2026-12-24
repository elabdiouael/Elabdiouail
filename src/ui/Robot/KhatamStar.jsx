/** Eight-pointed star of zellige: two squares, one turned by 45 degrees. */
export const STAR_POINTS = Array.from({ length: 16 }, (_, i) => {
  const radius = i % 2 ? 0.7654 : 1;
  const angle = (i * Math.PI) / 8;
  return `${(Math.sin(angle) * radius * 23).toFixed(2)},${(-Math.cos(angle) * radius * 23).toFixed(2)}`;
}).join(' ');

/** The star alone; color and motion come from the caller's class. */
export function KhatamStar({ size = 14, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="-24 -24 48 48" aria-hidden="true">
      <polygon points={STAR_POINTS} fill="currentColor" />
    </svg>
  );
}
