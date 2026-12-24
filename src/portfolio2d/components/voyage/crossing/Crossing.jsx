import styles from '@/portfolio2d/components/voyage/crossing/Crossing.module.css';

/** The open stretch of page before a chapter: scrolling over it is the walk to its world. `flat` = there is no voyage to see (no WebGL). */
export function Crossing({ to, flat }) {
  return <div className={styles.crossing} data-crossing={to} data-flat={flat || undefined} aria-hidden="true" />;
}
