'use client';

import { VOYAGE } from '@/config/voyage.config';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import styles from '@/portfolio2d/components/bloom/WorldPetals.module.css';

/** Wraps a button: point at it and small worlds come out of it, one per destination { id, label }; each flies there. */
export function WorldPetals({ worlds, children }) {
  return (
    <div className={styles.wrap} data-petals>
      {children}
      <ul className={styles.petals}>
        {worlds.map(({ id, label }, i) => {
          const { colors } = VOYAGE.worlds[id].bodies[0];
          return (
            <li key={id} className={styles.petal} style={{ '--i': i, '--a': colors[0], '--b': colors[1], '--c': VOYAGE.worlds[id].accent }}>
              <button type="button" onClick={() => scrollToTarget(`#${id}`)} data-cursor="Fly there">
                <span className={styles.globe} aria-hidden="true" />
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
