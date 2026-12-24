import { doorTile } from '@/portfolio2d/components/animation/doorTile';
import styles from '@/portfolio2d/components/animation/DoorLeaves.module.css';

const drawn = { backgroundImage: doorTile(false) };
const laid = { backgroundImage: doorTile(true) };

/** The two leaves of the entrance. Their tiles are laid from the floor up as --loaded goes from 0 to 1. */
export function DoorLeaves() {
  return ['left', 'right'].map((side) => (
    <div key={side} className={styles.leaf} data-leaf={side}>
      <span className={styles.wall} style={drawn} />
      <span className={styles.wall} data-laid="" style={laid} />
      <span className={styles.shade} />
      <span className={styles.medal} />
    </div>
  ));
}
