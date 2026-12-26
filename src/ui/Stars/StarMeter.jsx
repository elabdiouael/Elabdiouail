import { LOST_STARS } from '@/data/stars';
import { starPoints } from '@/lib/zellige';
import styles from './StarMeter.module.css';

const STAR = starPoints();
const place = ([x, y]) => `${(x * 44).toFixed(2)},${(-y * 44).toFixed(2)}`;
const OUTLINE = STAR.map(place).join(' ');
/** One kite per star: from the middle to a point of the seal, and its two inner corners. Clockwise from the top. */
const KITES = LOST_STARS.map((_, i) => {
  const tip = (4 - i * 2 + 16) % 16;
  return ['0,0', place(STAR[(tip + 1) % 16]), place(STAR[tip]), place(STAR[(tip + 15) % 16])].join(' ');
});

/** Zelli's seal: an eight-pointed star that is filled point by point. */
export function StarMeter({ count, size = 28 }) {
  return (
    <svg className={styles.seal} width={size} height={size} viewBox="-24 -24 48 48" aria-hidden="true" data-whole={count === KITES.length || undefined}>
      {KITES.map((points, i) => <polygon key={points} className={styles.kite} points={points} data-on={i < count || undefined} />)}
      <polygon className={styles.outline} points={OUTLINE} />
    </svg>
  );
}
