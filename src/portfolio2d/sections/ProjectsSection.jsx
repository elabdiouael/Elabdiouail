'use client';

import { useMemo, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { KineticText } from '../components/KineticText';
import { SegmentedControl } from '../components/SegmentedControl';
import { usePortfolio } from '../context';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useVelocitySkew } from '../hooks/useVelocitySkew';
import { GridIcon, TrackIcon } from '../components/icons';
import { ProjectCard } from './ProjectCard';
import { PROJECT_CATEGORIES, filterProjects, projectUsesSkill } from './projectFilters';
import motion from '../components/motion.module.css';
import ui from './section.module.css';
import styles from './ProjectsSection.module.css';

const CATEGORY_OPTIONS = PROJECT_CATEGORIES.map((c) => ({ value: c, label: c }));
const VIEW_OPTIONS = [
  { value: 'grid', label: 'Bento', icon: <GridIcon /> },
  { value: 'track', label: 'Track', icon: <TrackIcon /> },
];

/** Wing B in 2D: filterable flagship exhibits as a bento grid or a horizontal cinema track. */
export function ProjectsSection() {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const [category, setCategory] = useState('All');
  const [view, setView] = useState('grid');
  const { skill, setSkillFilter } = usePortfolio();
  const projects = useMemo(() => filterProjects(category), [category]);
  useScrollReveal(ref, [category, view]);
  useVelocitySkew(trackRef, view === 'track');

  const matches = projects.filter((p) => projectUsesSkill(p, skill)).length;

  return (
    <section id="exhibits" ref={ref} className={ui.section} aria-labelledby="p2-exhibits-title">
      <div className={`${ui.inner} ${motion.reveal}`} data-reveal>
        <header className={ui.head}>
          <div>
            <span className={ui.index} data-stagger><KineticText mode="decode" text="03 // EXHIBITION" /></span>
            <h2 id="p2-exhibits-title" className={ui.title} data-stagger>Six flagship exhibits.</h2>
            <p className={ui.lead} data-stagger>
              The same projects that play on the screens of the Project Cinema — hover to preview, open the case study, or walk straight to the screen in 3D.
            </p>
          </div>
          <SegmentedControl label="Projects layout" size="sm" options={VIEW_OPTIONS} value={view} onChange={setView} />
        </header>

        <div className={styles.toolbar} data-stagger>
          <SegmentedControl label="Filter by category" options={CATEGORY_OPTIONS} value={category} onChange={setCategory} />
          {skill && (
            <p className={styles.skill} role="status">
              <span>Highlighting <strong>{skill}</strong> · {matches} match{matches === 1 ? '' : 'es'}</span>
              <button type="button" className={ui.link} onClick={() => setSkillFilter(null)}>Clear</button>
            </p>
          )}
        </div>

        <div
          ref={trackRef}
          className={view === 'grid' ? styles.grid : styles.track}
          style={{ '--card-w': PORTFOLIO2D_CONFIG.track.cardWidth }}
          tabIndex={view === 'track' ? 0 : undefined}
          aria-label={view === 'track' ? 'Projects track — scroll horizontally' : undefined}
          role={view === 'track' ? 'region' : undefined}
        >
          {projects.map((p, i) => (
            <div key={p.id} className={styles.cell} data-stagger style={{ '--reveal-i': i }}>
              <ProjectCard project={p} index={i} dimmed={!projectUsesSkill(p, skill)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
