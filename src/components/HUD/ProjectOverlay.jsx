'use client';

import { getExhibitById } from '@/data/projects';
import { useGameStore } from '@/store/useGameStore';
import styles from './ProjectOverlay.module.css';

export function ProjectOverlay() {
  const phase = useGameStore((s) => s.phase);
  const focusedId = useGameStore((s) => s.focusedId);
  const isClassicView = useGameStore((s) => s.isClassicView);

  const isActivePhase = (phase === 'explore' || phase === 'tour') && !isClassicView;
  const exhibit = isActivePhase ? getExhibitById(focusedId) : null;
  const isVisible = Boolean(exhibit);

  const accentStyle = exhibit
    ? { '--exhibit-accent': exhibit.accentColor }
    : undefined;

  return (
    <aside
      id="project-overlay"
      className={`${styles.card} ${isVisible ? styles.cardVisible : ''}`}
      style={accentStyle}
      aria-live="polite"
      aria-hidden={!isVisible}
    >
      {exhibit && (
        <>
          <div className={styles.metaRow}>
            <span className={styles.swatch} aria-hidden="true" />
            <span className={styles.eyebrow}>
              {exhibit.category} · {exhibit.year}
            </span>
          </div>

          <h2 className={styles.title}>{exhibit.title}</h2>
          {exhibit.role && <p className={styles.role}>{exhibit.role}</p>}
          <p className={styles.description}>{exhibit.description}</p>

          {Array.isArray(exhibit.techStack) && exhibit.techStack.length > 0 && (
            <ul className={styles.chips} aria-label="Technologies">
              {exhibit.techStack.map((tech) => (
                <li key={tech} className={styles.chip}>
                  {tech}
                </li>
              ))}
            </ul>
          )}

          <div className={styles.actions}>
            {exhibit.kind === 'about' ? (
              <>
                <a
                  href={exhibit.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryLink}
                  aria-label="Open GitHub profile in a new tab"
                >
                  GitHub (E)
                </a>
                <a
                  href={exhibit.email}
                  className={styles.secondaryLink}
                  aria-label={`Send email to ${exhibit.emailLabel}`}
                >
                  Email
                </a>
                <a
                  href={exhibit.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryLink}
                  aria-label="Open LinkedIn profile in a new tab"
                >
                  LinkedIn
                </a>
              </>
            ) : (
              <>
                <a
                  href={exhibit.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryLink}
                  aria-label={`Open live site for ${exhibit.title}`}
                >
                  Open live site (E)
                </a>
                {exhibit.repoUrl && (
                  <a
                    href={exhibit.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.secondaryLink}
                    aria-label={`View source code for ${exhibit.title}`}
                  >
                    Code
                  </a>
                )}
              </>
            )}
          </div>
        </>
      )}
    </aside>
  );
}
