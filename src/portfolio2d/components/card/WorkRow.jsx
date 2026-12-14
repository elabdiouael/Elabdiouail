'use client';

import { ArrowRightIcon } from '@/portfolio2d/components/brand/icons';
import styles from '@/portfolio2d/components/card/WorkRow.module.css';

/** One project row: giant title that slides on hover, meta, stack and the 3D shortcut. */
export function WorkRow({ project, index, dimmed, inMuseum, onHover, onOpen, onVisit }) {
  return (
    <li className={styles.row} data-flip-id={project.id} data-dimmed={dimmed || undefined} style={{ '--accent': project.accentColor }}>
      <button
        type="button"
        className={styles.rowMain}
        onPointerEnter={() => onHover(project.id)}
        onFocus={() => onHover(project.id)}
        onClick={() => onOpen(project.id)}
        data-cursor="PLAY CASE"
        aria-label={`Open the case study: ${project.title}`}
      >
        <span className={styles.rowIndex}>{String(index + 1).padStart(2, '0')}</span>
        <span className={styles.rowTitle}>
          <span className={styles.rowTitleInner}>{project.title}</span>
          <span className={styles.rowSub}>{project.subtitle}</span>
        </span>
        <span className={styles.rowMeta}>
          <span>{project.category}</span>
          <span>{project.year}</span>
        </span>
        <span className={styles.rowArrow} aria-hidden="true"><ArrowRightIcon size={22} /></span>
      </button>
      <div className={styles.rowFoot}>
        <span className={styles.rowStack}>{project.techStack.join(' · ')}</span>
        {inMuseum && <button type="button" className={styles.rowVisit} onClick={() => onVisit(project.id)} data-cursor="TELEPORT">View in 3D →</button>}
      </div>
    </li>
  );
}
