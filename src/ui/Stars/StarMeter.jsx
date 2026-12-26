import { LOST_STARS } from '@/data/stars';
import { sparkPath } from '@/lib/spark';
import styles from './StarMeter.module.css';

const STAR = sparkPath(20);
/** Where each star has its place on the ring: turn in degrees, clockwise from the top. */
const PLACES = LOST_STARS.map((_, i) => (i * 360) / LOST_STARS.length);

/** The ring of the eight lost stars, lit one by one as they are found. */
export function StarMeter({ count, size = 28 }) {
  return (
    <svg className={styles.ring} width={size} height={size} viewBox="-24 -24 48 48" aria-hidden="true" data-whole={count === PLACES.length || undefined}>
      <circle className={styles.track} r="15" />
      {PLACES.map((turn, i) => <path key={turn} className={styles.star} d={STAR} transform={`rotate(${turn}) translate(0 -15) scale(0.72)`} data-on={i < count || undefined} />)}
    </svg>
  );
}
