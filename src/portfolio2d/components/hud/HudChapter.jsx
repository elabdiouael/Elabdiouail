'use client';

import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

const { sections } = PORTFOLIO2D_CONFIG;
const pad = (n) => String(n).padStart(2, '0');

/** Bottom-left: "03 / 11 — The gauge" and one dash per chapter (click to jump). */
export function HudChapter({ index }) {
  const chapter = sections[index];
  return (
    <div className={`${styles.corner} ${styles.bl}`}>
      <p className={styles.count}>
        <span className={styles.countNum} key={chapter.id}>{pad(index)}</span>
        <span className={styles.countOf}>/ {pad(sections.length - 1)}</span>
        <span className={styles.countTitle} key={`t-${chapter.id}`}>{chapter.title}</span>
      </p>
      <nav className={styles.dashes} aria-label="Chapters">
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={styles.dash}
            data-on={i === index}
            data-past={i < index}
            onClick={() => scrollToTarget(`#${s.id}`)}
            aria-label={`${pad(i)} ${s.label}`}
            aria-current={i === index ? 'step' : undefined}
            data-cursor={s.label.toUpperCase()}
          />
        ))}
      </nav>
    </div>
  );
}
