import { useId } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { starPoints, toPath } from './geometry';
import styles from './zellige.module.css';

const { friezeTile: T } = PORTFOLIO2D_CONFIG.zellige;

/** Hairline zellige frieze divider: a repeating band of khatam stars and lozenges. */
export function ZelligeFrieze({ className = '' }) {
  const id = useId().replace(/:/g, '');
  const h = T / 2;
  return (
    <svg className={`${styles.frieze} ${className}`} width="100%" height={T} aria-hidden="true">
      <defs>
        <pattern id={`fz-${id}`} width={T} height={T} patternUnits="userSpaceOnUse">
          <path className={styles.patternLine} d={toPath(starPoints(8, 2, 1), T * 0.36, h, h)} />
          <path className={styles.patternAccent} d={`M0 ${h} L${h * 0.32} ${h - h * 0.32} L${h * 0.64} ${h} L${h * 0.32} ${h + h * 0.32} Z`} />
          <line className={styles.patternLine} x1="0" y1="0.5" x2={T} y2="0.5" />
          <line className={styles.patternLine} x1="0" y1={T - 0.5} x2={T} y2={T - 0.5} />
        </pattern>
      </defs>
      <rect width="100%" height={T} fill={`url(#fz-${id})`} />
    </svg>
  );
}
