'use client';

import { getExhibitById } from '@/data/exhibitRegistry';
import { useText } from '@/hooks/useText';
import { exhibitPrompt } from '@/lib/exhibitPrompt';
import { useGameStore } from '@/store/useGameStore';
import styles from './ProjectOverlay.module.css';

/** Wall-label style card for the exhibit in focus; the full story opens with E (or the button). */
export function ProjectOverlay({ isTouch }) {
  const { prompts, inspect } = useText();
  const phase = useGameStore((s) => s.phase);
  const focusedId = useGameStore((s) => s.focusedId);
  const isClassicView = useGameStore((s) => s.isClassicView);
  const openInspect = useGameStore((s) => s.openInspect);

  // Walking on a phone, the thumb button already names the exhibit.
  const isActivePhase = (phase === 'tour' || (phase === 'explore' && !isTouch)) && !isClassicView;
  const exhibit = isActivePhase ? getExhibitById(focusedId) : null;
  const isVisible = Boolean(exhibit);
  const tags = exhibit?.techStack || exhibit?.stack || [];
  const meta = exhibit?.kind === 'project' ? `${exhibit.year} · ${exhibit.role}` : exhibit?.subtitle;

  return (
    <aside
      id="project-overlay"
      className={`${styles.card} ${isVisible ? styles.cardVisible : ''}`}
      style={exhibit?.accentColor ? { '--exhibit-accent': exhibit.accentColor } : undefined}
      aria-live="polite"
      aria-hidden={!isVisible}
    >
      {exhibit && (
        <>
          <div className={styles.metaRow}>
            <span className={styles.swatch} aria-hidden="true" />
            <span className={styles.eyebrow}>{meta}</span>
          </div>
          <h2 className={styles.title}>{exhibit.title}</h2>
          {exhibit.kind === 'project' && <p className={styles.description}>{exhibit.subtitle}</p>}
          {tags.length > 0 && (
            <ul className={styles.chips} aria-label={inspect.stack}>
              {tags.map((tech) => <li key={tech} className={styles.chip}>{tech}</li>)}
            </ul>
          )}
          {phase === 'tour' && (
            <div className={styles.actions}>
              <button type="button" className={styles.primaryLink} onClick={() => openInspect(exhibit.id)}>
                {exhibitPrompt(exhibit, prompts)}{isTouch ? '' : ' (E)'}
              </button>
            </div>
          )}
        </>
      )}
    </aside>
  );
}
