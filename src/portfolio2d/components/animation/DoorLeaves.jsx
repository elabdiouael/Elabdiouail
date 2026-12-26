import { STRATA } from '@/config/strata.config';
import { strataPaths } from '@/lib/strata';
import styles from '@/portfolio2d/components/animation/DoorLeaves.module.css';

const LAYERS = strataPaths(STRATA.night.layers).reverse();

/** The whole wall, of which a leaf shows its half: only the lines, or the layers themselves. */
function Wall({ laid }) {
  return (
    <svg className={styles.wall} data-laid={laid ? '' : undefined} viewBox="0 0 1000 1000" preserveAspectRatio="none">
      {LAYERS.map(({ body, seam, color, line, top }) => (
        <g key={top}>
          {laid && <path d={body} fill={color} />}
          <path className={styles.seam} d={seam} style={laid && line ? { stroke: line, strokeWidth: 2, opacity: 1 } : undefined} />
        </g>
      ))}
    </svg>
  );
}

/** The two leaves of the entrance. Their layers rise from the floor as --loaded goes from 0 to 1. */
export function DoorLeaves() {
  return ['left', 'right'].map((side) => (
    <div key={side} className={styles.leaf} data-leaf={side}>
      <Wall />
      <Wall laid />
      <span className={styles.shade} />
      <span className={styles.medal} />
    </div>
  ));
}
