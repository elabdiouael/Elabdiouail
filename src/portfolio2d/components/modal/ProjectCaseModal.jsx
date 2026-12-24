'use client';

import { useCallback, useEffect, useRef } from 'react';
import { getExhibitById } from '@/data/exhibitRegistry';
import { WORK as PROJECTS } from '@/data/projects2d';
import { VideoPlayer } from '@/ui/Inspect/VideoPlayer';
import { useVideoAvailability } from '@/ui/Inspect/useVideoAvailability';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon, ExternalIcon, GithubIcon } from '@/portfolio2d/components/brand/icons';
import { usePortfolio } from '@/portfolio2d/context';
import { useDialogFocus } from '@/portfolio2d/hooks/useDialogFocus';
import { ProjectPreview } from '@/portfolio2d/components/preview/ProjectPreview';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/components/modal/ProjectCaseModal.module.css';

function CaseMedia({ project }) {
  const status = useVideoAvailability(project.videoUrl);
  if (status === 'ready') return <VideoPlayer src={project.videoUrl} poster={project.posterUrl} title={project.title} />;
  return <ProjectPreview project={project} active />;
}

/**
 * Full case-study cinema modal: video (or the animated exhibit preview),
 * breakdown, stack, links, ←/→ to browse and a portal to the 3D screen.
 * A non-project id (e.g. a timeline plaque deep link) scrolls to its card.
 */
export function ProjectCaseModal({ id, onChange }) {
  const ref = useRef(null);
  const { goTo3D } = usePortfolio();
  const index = PROJECTS.findIndex((p) => p.id === id);
  const project = index >= 0 ? PROJECTS[index] : null;
  const close = useCallback(() => onChange(null), [onChange]);
  useDialogFocus(ref, Boolean(project), close);

  useEffect(() => {
    if (!id || project) return;
    if (getExhibitById(id)) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    onChange(null);
  }, [id, project, onChange]);

  const step = useCallback((d) => onChange(PROJECTS[(index + d + PROJECTS.length) % PROJECTS.length].id), [index, onChange]);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, [role="slider"], input[type="range"]')) return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, step]);

  if (!project) return null;

  return (
    <div className={styles.backdrop} onClick={close} data-lenis-prevent>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="p2-case-title" className={styles.dialog} style={{ '--accent': project.accentColor }} onClick={(e) => e.stopPropagation()}>
        <header className={styles.bar}>
          <span className={styles.count}>{String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}, {project.category}</span>
          <div className={styles.nav}>
            <button type="button" className={styles.iconBtn} onClick={() => step(-1)} aria-label="Previous project"><ChevronLeftIcon /></button>
            <button type="button" className={styles.iconBtn} onClick={() => step(1)} aria-label="Next project"><ChevronRightIcon /></button>
            <button type="button" className={styles.iconBtn} onClick={close} aria-label="Close case study"><CloseIcon /></button>
          </div>
        </header>
        <div className={styles.media} key={project.id}><CaseMedia project={project} /></div>
        <div className={styles.body}>
          <div>
            <h2 id="p2-case-title" className={styles.title}>{project.title}</h2>
            <p className={styles.subtitle}>{project.subtitle}</p>
            <ul className={styles.highlights}>
              {project.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
          <aside className={styles.facts}>
            <dl>
              <div><dt>Year</dt><dd>{project.year}</dd></div>
              <div><dt>Role</dt><dd>{project.role}</dd></div>
            </dl>
            <ul className={styles.stack} aria-label="Tech stack">
              {project.techStack.map((t) => <li key={t} className={ui.chip}>{t}</li>)}
            </ul>
            <div className={styles.links}>
              {project.githubUrl && <a className={ui.btnGhost} href={project.githubUrl} target="_blank" rel="noopener noreferrer"><GithubIcon /> GitHub</a>}
              {project.liveUrl && <a className={ui.btnGhost} href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalIcon /> Live demo</a>}
              {getExhibitById(project.id) && <button type="button" className={ui.btn} onClick={() => goTo3D(project.id)} data-cursor="See in 3D">Walk to this exhibit in 3D <ArrowRightIcon /></button>}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
