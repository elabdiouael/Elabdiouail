import { MUSEUM } from '@/config/museum.config';
import styles from '@/portfolio2d/components/brand/FloorplanMark.module.css';

const { bounds, zones } = MUSEUM;
const PAD = 0.4;
const VIEW = [bounds.minX - PAD, bounds.minZ - PAD, bounds.maxX - bounds.minX + PAD * 2, bounds.maxZ - bounds.minZ + PAD * 2].join(' ');

/** The museum as an architect draws it: its real rooms seen from above, one line per room. `draw` = the lines draw themselves. */
export function FloorplanMark({ width = 120, draw = false, className = '' }) {
  return (
    <svg className={`${styles.plan} ${draw ? styles.draw : ''} ${className}`} viewBox={VIEW} width={width} aria-hidden="true">
      {Object.values(zones).map(({ x, z }) => (
        <path key={`${x}-${z}`} pathLength="1" d={`M${x[0]} ${z[0]}H${x[1]}V${z[1]}H${x[0]}Z`} />
      ))}
    </svg>
  );
}
