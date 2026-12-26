import { LOST_STARS } from '@/data/stars';
import styles from './StarList.module.css';

/** The eight lost stars: found ones are ticked off, the others give a hint. `text` = UI.<language>.stars. */
export function StarList({ found, text, language }) {
  return [['2d', text.pages], ['3d', text.museum]].map(([mode, title]) => (
    <section key={mode} className={styles.group}>
      <h3>{title}</h3>
      <ul>
        {LOST_STARS.filter((s) => s.mode === mode).map((s) => {
          const has = found.includes(s.id);
          return (
            <li key={s.id} data-found={has || undefined}>
              <svg viewBox="-24 -24 48 48" width="18" height="18" aria-hidden="true"><path d="M0-22 6.4-15.6H15.6V-6.4L22 0 15.6 6.4V15.6H6.4L0 22-6.4 15.6H-15.6V6.4L-22 0-15.6-6.4V-15.6H-6.4Z" /></svg>
              <span>{s.hint[language]}</span>
              {has && <strong>{text.found}</strong>}
            </li>
          );
        })}
      </ul>
    </section>
  ));
}
