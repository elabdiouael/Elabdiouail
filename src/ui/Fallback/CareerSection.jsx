'use client';

import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { SKILL_PILLARS, TIMELINE } from '@/data/cv';
import styles from './ProjectsList.module.css';

/** Semantic HTML career timeline + skills (SEO / no-WebGL / classic view). */
export function CareerSection({ tabIndex }) {
  return (
    <section aria-labelledby="classic-career-heading">
      <h2 id="classic-career-heading" className={styles.sectionHeading}>Career &amp; Education</h2>
      <ol className={`${styles.grid} ${styles.plainList}`}>
        {TIMELINE.map((t) => (
          <li key={t.id} className={styles.card}>
            <div>
              <div className={styles.cardMeta}><span>{t.kind} · {t.period}</span></div>
              <h3 className={styles.cardTitle}>{t.role}</h3>
              <p className={styles.cardDesc}>{t.org}</p>
              <ul className={styles.cardDesc}>{t.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
            <ul className={styles.stack} aria-label="Stack">
              {t.stack.map((s) => <li key={s} className={styles.chip}>{s}</li>)}
            </ul>
          </li>
        ))}
      </ol>

      <h2 className={styles.sectionHeading}>Skills</h2>
      <div className={styles.grid}>
        {SKILL_PILLARS.map((p) => (
          <article key={p.label} className={styles.card}>
            <h3 className={styles.cardTitle}>{p.label}</h3>
            <ul className={styles.stack}>{p.items.map((i) => <li key={i} className={styles.chip}>{i}</li>)}</ul>
          </article>
        ))}
      </div>
      <p className={styles.heroBio}>
        <a className={styles.contactLink} href={INTERACTION_CONFIG.cv.pdfUrl} download tabIndex={tabIndex}>Download full CV (PDF)</a>
      </p>
    </section>
  );
}
