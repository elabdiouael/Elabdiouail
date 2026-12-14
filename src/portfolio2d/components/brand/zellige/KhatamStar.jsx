import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { polygonPoints, starPoints, toPath } from '@/portfolio2d/components/brand/zellige/geometry';
import styles from '@/portfolio2d/components/brand/zellige/zellige.module.css';

const Z = PORTFOLIO2D_CONFIG.zellige;

/**
 * Drafted 8-point Khatam (two interlaced squares) with an inner 16-point
 * rosette and octagon. Lines draw themselves (`pathLength=1` + dashoffset)
 * once an ancestor carries `data-revealed` or `draw` is set.
 */
export function KhatamStar({ size = 64, className = '', draw = false, sixteen = true, title }) {
  const c = 50;
  const r = 46;
  return (
    <svg
      className={`${styles.khatam} ${draw ? styles.drawNow : ''} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path className={styles.line} pathLength="1" d={toPath(starPoints(Z.khatamPoints, 2, 1), r, c, c)} />
      {sixteen && <path className={`${styles.line} ${styles.late}`} pathLength="1" d={toPath(starPoints(16, 4, 1, Math.PI / 16), r * Z.sixteenInner, c, c)} />}
      <path className={`${styles.line} ${styles.later}`} pathLength="1" d={toPath(polygonPoints(8, 1, Math.PI / 8), r * 0.34, c, c)} />
      <circle className={`${styles.line} ${styles.later}`} pathLength="1" cx={c} cy={c} r={r * 0.14} />
    </svg>
  );
}
