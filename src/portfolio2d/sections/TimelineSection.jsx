'use client';

import { useMemo, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { TIMELINE } from '@/data/cv';
import { KineticText } from '../components/KineticText';
import { SegmentedControl } from '../components/SegmentedControl';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { TimelineEntry } from './TimelineEntry';
import motion from '../components/motion.module.css';
import ui from './section.module.css';
import styles from './TimelineSection.module.css';

const FILTERS = PORTFOLIO2D_CONFIG.timelineFilters;
const FILTER_OPTIONS = Object.keys(FILTERS).map((k) => ({ value: k, label: k }));
const NEWEST_FIRST = [...TIMELINE].reverse();

/** Wing A in 2D: filterable career & education timeline on a scroll-drawn spine. */
export function TimelineSection() {
  const ref = useRef(null);
  const listRef = useRef(null);
  const [filter, setFilter] = useState('All');
  const entries = useMemo(() => {
    const kinds = FILTERS[filter];
    return kinds ? NEWEST_FIRST.filter((e) => kinds.includes(e.kind)) : NEWEST_FIRST;
  }, [filter]);
  useScrollReveal(ref, [filter]);
  useScrollProgress(listRef);

  return (
    <section id="timeline" ref={ref} className={ui.section} aria-labelledby="p2-timeline-title">
      <div className={`${ui.inner} ${motion.reveal}`} data-reveal>
        <header className={ui.head}>
          <div>
            <span className={ui.index} data-stagger><KineticText mode="decode" text="04 // CAREER WING" /></span>
            <h2 id="p2-timeline-title" className={ui.title} data-stagger>Career &amp; education.</h2>
            <p className={ui.lead} data-stagger>The plaques of the career wing, newest first. Open one for the detail, or walk up to the plaque in 3D.</p>
          </div>
          <SegmentedControl label="Filter timeline" options={FILTER_OPTIONS} value={filter} onChange={setFilter} />
        </header>
        <div ref={listRef} className={styles.wrap}>
          <svg className={styles.spine} viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden="true">
            <line x1="1" y1="0" x2="1" y2="100" pathLength="1" className={styles.spineBase} />
            <line x1="1" y1="0" x2="1" y2="100" pathLength="1" className={styles.spineLit} />
          </svg>
          <ol className={styles.list}>
            {entries.map((e, i) => <TimelineEntry key={e.id} entry={e} index={i} />)}
          </ol>
        </div>
      </div>
    </section>
  );
}
