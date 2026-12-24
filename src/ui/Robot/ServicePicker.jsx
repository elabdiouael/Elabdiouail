'use client';

import { SERVICES, serviceText } from '@/data/robot/services';
import { useText } from '@/hooks/useText';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useRobotStore } from '@/store/useRobotStore';
import { ServiceDrawing } from './ServiceDrawing';
import styles from './ServicePicker.module.css';
import tile from './tile.module.css';

/** The four kinds of website. Picking one hands over the order sheet. */
export function ServicePicker() {
  const { robot } = useText();
  const language = useLanguageStore((s) => s.language);
  const pickService = useRobotStore((s) => s.pickService);
  const chosen = useRobotStore((s) => s.service);
  return (
    <div className={styles.menu}>
      <h3 className={styles.title}>{robot.services}</h3>
      <ul className={styles.list}>
        {SERVICES.map((s, i) => (
          <li key={s.id}>
            <button type="button" className={`${tile.plain} ${styles.item}`} data-autofocus={i === 0 ? '' : undefined} aria-pressed={chosen === s.id} onClick={() => pickService(s.id)}>
              <ServiceDrawing id={s.id} />
              <span>
                <span className={styles.name}>{serviceText(s, language).title}</span>
                <span className={styles.line}>{serviceText(s, language).line}</span>
                <span className={styles.for}>{serviceText(s, language).goodFor}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.note}>{robot.prices}</p>
    </div>
  );
}
