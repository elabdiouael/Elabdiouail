/**
 * Flat line-art worker for the SafeVision demo. Each protective item is drawn
 * only while worn; `boxes` are the detection rectangles (viewBox units).
 */
export const GEAR_BOXES = {
  helmet: { x: 66, y: 8, w: 68, h: 40 },
  goggles: { x: 74, y: 44, w: 52, h: 22 },
  vest: { x: 58, y: 92, w: 84, h: 92 },
  gloves: { x: 26, y: 168, w: 148, h: 36 },
};

export function WorkerFigure({ worn, className }) {
  return (
    <g className={className}>
      {/* body */}
      <circle cx="100" cy="58" r="24" fill="#c9a27e" />
      <path d="M62 190 V118 a38 30 0 0 1 76 0 V190" fill="#3a4250" />
      <path d="M62 120 L38 182 M138 120 L162 182" stroke="#3a4250" strokeWidth="14" strokeLinecap="round" />
      <path d="M78 190 V250 M122 190 V250" stroke="#2c323c" strokeWidth="20" strokeLinecap="round" />
      {worn.helmet && <path d="M72 46 a28 26 0 0 1 56 0 h8 v6 h-72 v-6z" fill="#f2b632" />}
      {worn.goggles && <rect x="80" y="50" width="40" height="12" rx="6" fill="#1d6fa3" opacity="0.9" />}
      {worn.vest && (
        <g>
          <path d="M66 106 L90 96 V184 H66z M134 106 L110 96 V184 H134z" fill="#ff7a1a" />
          <path d="M66 150 H90 M110 150 H134" stroke="#f1f1e8" strokeWidth="6" />
        </g>
      )}
      {worn.gloves && (
        <g fill="#e8d34a">
          <circle cx="36" cy="186" r="10" />
          <circle cx="164" cy="186" r="10" />
        </g>
      )}
    </g>
  );
}
