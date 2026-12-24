'use client';

import { SERVICES } from '@/data/robot/services';
import { useRobotStore } from '@/store/useRobotStore';
import { ServiceDrawing } from './ServiceDrawing';
import styles from './ServicePicker.module.css';
import tile from './tile.module.css';

/** The four kinds of website. Picking one hands over the order sheet. */
export function ServicePicker() {
  const pickService = useRobotStore((s) => s.pickService);
  const chosen = useRobotStore((s) => s.service);
  return (
    <div className={styles.menu}>
      <h3 className={styles.title}>What shall we build?</h3>
      <ul className={styles.list}>
        {SERVICES.map((s, i) => (
          <li key={s.id}>
            <button type="button" className={`${tile.plain} ${styles.item}`} data-autofocus={i === 0 ? '' : undefined} aria-pressed={chosen === s.id} onClick={() => pickService(s.id)}>
              <ServiceDrawing id={s.id} />
              <span>
                <span className={styles.name}>{s.title}</span>
                <span className={styles.line}>{s.line}</span>
                <span className={styles.for}>{s.goodFor}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.note}>No prices here: every quote comes from Ouael, after he has read your sheet.</p>
    </div>
  );
}
