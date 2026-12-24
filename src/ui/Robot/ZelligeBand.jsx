import { STAR_POINTS } from './KhatamStar';

/** Star-and-cross zellige, tone on tone: the glaze behind Zelli's name (one SVG pattern). */
export function ZelligeBand({ className }) {
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true">
      <pattern id="zelli-band" width="46" height="46" patternUnits="userSpaceOnUse">
        <polygon points={STAR_POINTS} transform="translate(23 23)" fill="currentColor" />
        <polygon points={STAR_POINTS} transform="translate(23 23) scale(0.42)" fill="none" stroke="currentColor" strokeWidth="2.4" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#zelli-band)" />
    </svg>
  );
}
