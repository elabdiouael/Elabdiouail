import { LOST_STARS } from '@/data/stars';
import { sparkPath } from '@/lib/spark';
import styles from './StarList.module.css';

const STAR = sparkPath(44);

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
              <svg viewBox="-24 -24 48 48" width="18" height="18" aria-hidden="true"><path d={STAR} /></svg>
              <span>{s.hint[language]}</span>
              {has && <strong>{text.found}</strong>}
            </li>
          );
        })}
      </ul>
    </section>
  ));
}
