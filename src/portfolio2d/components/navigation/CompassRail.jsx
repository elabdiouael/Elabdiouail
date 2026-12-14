'use client';

import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useActiveSection } from '@/portfolio2d/hooks/useActiveSection';
import styles from '@/portfolio2d/components/navigation/CompassRail.module.css';

const SECTIONS = PORTFOLIO2D_CONFIG.sections.filter((s) => s.nav !== false);
const IDS = SECTIONS.map((s) => s.id);

/**
 * Fixed vertical compass: diamond node per section, a brass spine filling with
 * scroll. Numbers match the section eyebrows (the atrium is 00).
 */
export function CompassRail() {
  const { active, progress } = useActiveSection(IDS);
  return (
    <nav className={styles.rail} aria-label="Section compass">
      <span className={styles.spine} aria-hidden="true">
        <span className={styles.fill} style={{ transform: `scaleY(${progress})` }} />
      </span>
      <ol className={styles.list}>
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className={styles.node} aria-current={active === s.id ? 'true' : undefined} data-cursor="JUMP">
              <span className={styles.diamond} aria-hidden="true" />
              <span className={styles.label}>
                {String(i).padStart(2, '0')} {s.label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
