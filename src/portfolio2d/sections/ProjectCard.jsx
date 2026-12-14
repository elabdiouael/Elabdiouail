'use client';

import { useRef, useState } from 'react';
import { usePortfolio } from '../context';
import { useTilt3D } from '../hooks/usePointerFx';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { ProjectPreview } from './ProjectPreview';
import ui from './section.module.css';
import styles from './ProjectCard.module.css';

/**
 * Transformer-style exhibit card: tilts toward the cursor, opens a qaws arch
 * over a live preview, runs a brass/blue border beam and staggers its pills.
 */
export function ProjectCard({ project, index, dimmed }) {
  const ref = useRef(null);
  const timer = useRef(0);
  const [active, setActive] = useState(false);
  const { openCase, goTo3D } = usePortfolio();
  useTilt3D(ref);

  const enter = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(true), PORTFOLIO2D_CONFIG.hover.previewDelayMs);
  };
  const leave = () => {
    clearTimeout(timer.current);
    setActive(false);
  };

  return (
    <article
      ref={ref}
      className={styles.card}
      data-active={active || undefined}
      data-dimmed={dimmed || undefined}
      style={{ '--accent': project.accentColor, '--persp': `${PORTFOLIO2D_CONFIG.hover.tiltPerspective}px` }}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onFocus={enter}
      onBlur={leave}
      aria-labelledby={`p2-card-${project.id}`}
    >
      <span className={styles.beam} aria-hidden="true" />
      <div className={styles.body}>
        <div className={styles.archFrame} data-frame data-cursor="VIEW CASE" onClick={() => openCase(project.id)}>
          <ProjectPreview project={project} active={active} />
        </div>
        <div className={styles.meta}>
          <span className={styles.index}>{`${String(index + 1).padStart(2, '0')} // ${project.category}`}</span>
          <span className={styles.year}>{project.year}</span>
        </div>
        <h3 id={`p2-card-${project.id}`} className={styles.title}>{project.title}</h3>
        <p className={styles.subtitle}>{project.subtitle}</p>
        <ul className={styles.pills} aria-label="Tech stack">
          {project.techStack.map((t, i) => (
            <li key={t} className={ui.chip} style={{ '--pill-i': i }}>{t}</li>
          ))}
        </ul>
        <div className={styles.actions}>
          <button type="button" className={ui.link} onClick={() => openCase(project.id)} data-cursor="VIEW CASE">Open case study</button>
          <button type="button" className={styles.teleport} onClick={() => goTo3D(project.id)} data-cursor="TELEPORT">View in 3D gallery →</button>
        </div>
      </div>
    </article>
  );
}
