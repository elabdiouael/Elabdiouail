import { useId } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import styles from './zellige.module.css';

const { sebkaCell: S } = PORTFOLIO2D_CONFIG.zellige;

/** Sebka lattice (interlaced lozenge net with lobed arcs), drawn as a faint background plane. */
export function SebkaLattice({ className = '' }) {
  const id = useId().replace(/:/g, '');
  const h = S / 2;
  const q = S / 4;
  return (
    <svg className={`${styles.sebka} ${className}`} width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id={`sb-${id}`} width={S} height={S} patternUnits="userSpaceOnUse">
          <path className={styles.patternLine} d={`M0 ${h} L${h} 0 L${S} ${h} L${h} ${S} Z`} />
          <path className={styles.patternLine} d={`M${q} ${h} Q${h} ${q} ${S - q} ${h} Q${h} ${S - q} ${q} ${h} Z`} />
          <circle className={styles.patternAccent} cx={h} cy={h} r="1.2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#sb-${id})`} />
    </svg>
  );
}
