'use client';

import { PROFILE } from '@/data/cv';
import { PROJECTS } from '@/data/exhibitRegistry';
import { CareerSection } from '@/ui/Fallback/CareerSection';
import { useGameStore } from '@/store/useGameStore';
import styles from './ProjectsList.module.css';

export function ProjectsList({ isVisible, hasWebGL }) {
  const closeClassicView = useGameStore((s) => s.closeClassicView);
  const HeroHeading = isVisible ? 'h1' : 'h2';

  return (
    <div
      id="classic-projects-view"
      className={isVisible ? styles.page : 'srOnly'}
      aria-hidden={!isVisible ? undefined : false}
    >
      <div className={styles.container}>
        <header className={styles.topBar}>
          <div>
            <span className={styles.eyebrow}>
              Engineering Museum · Classic Catalogue
            </span>
          </div>

          {hasWebGL ? (
            <button
              type="button"
              id="btn-return-3d-gallery"
              className={styles.returnBtn}
              onClick={closeClassicView}
              tabIndex={isVisible ? 0 : -1}
              aria-label="Return to interactive 3D gallery"
            >
              ← Return to the 3D museum
            </button>
          ) : (
            <span className={styles.fallbackBadge}>
              Classic Edition (WebGL Unavailable)
            </span>
          )}
        </header>

        <section className={styles.hero} aria-labelledby="classic-curator-name">
          <HeroHeading id="classic-curator-name" className={styles.heroTitle}>
            {PROFILE.name}
          </HeroHeading>
          <p className={styles.heroRole}>{PROFILE.title}</p>
          <p className={styles.heroBio}>{PROFILE.summary}</p>

          <div className={styles.contactLinks}>
            <a
              href={`mailto:${PROFILE.email}`}
              className={styles.contactLink}
              tabIndex={isVisible ? 0 : -1}
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactLink}
              tabIndex={isVisible ? 0 : -1}
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactLink}
              tabIndex={isVisible ? 0 : -1}
            >
              LinkedIn
            </a>
          </div>
        </section>

        <CareerSection tabIndex={isVisible ? 0 : -1} />

        <section aria-labelledby="classic-exhibits-heading">
          <h2 id="classic-exhibits-heading" className={styles.sectionHeading}>
            Selected Works ({PROJECTS.length})
          </h2>

          <div className={styles.grid}>
            {PROJECTS.map((project) => (
              <article key={project.id} className={styles.card}>
                <div>
                  <div className={styles.cardMeta}>
                    <span
                      className={styles.dot}
                      style={{ backgroundColor: project.accentColor }}
                      aria-hidden="true"
                    />
                    <span>
                      {project.year} · {project.role}
                    </span>
                  </div>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardDesc}>{project.subtitle}</p>
                </div>

                <div>
                  <ul className={styles.stack} aria-label="Tech stack">
                    {project.techStack.map((item) => (
                      <li key={item} className={styles.chip}>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.cardLinks}>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.liveLink}
                        tabIndex={isVisible ? 0 : -1}
                      >
                        Open live site ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.repoLink}
                        tabIndex={isVisible ? 0 : -1}
                      >
                        Source code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
