'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { getExhibitById } from '@/data/exhibitRegistry';
import { WORK, WORK_CATEGORIES } from '@/data/projects2d';
import { SegmentedControl } from '@/portfolio2d/components/button/SegmentedControl';
import { usePortfolio } from '@/portfolio2d/context';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { Flip, gsap } from '@/portfolio2d/motion/gsap';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { projectUsesSkill } from '@/portfolio2d/utils/projectFilters';
import { WorkPreview } from '@/portfolio2d/components/preview/WorkPreview';
import { WorkRow } from '@/portfolio2d/components/card/WorkRow';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/WorkSection.module.css';

const OPTIONS = WORK_CATEGORIES.map((c) => ({ value: c, label: c === 'All' ? `All ${WORK.length}` : `${c} ${WORK.filter((p) => p.category === c).length}` }));

/**
 * Selected work (the finale): category filter with FLIP re-layout, a skill
 * highlight coming from the toolbox, giant rows and a cursor-following
 * video / animated preview. Click a row → case study; "View in 3D" → museum.
 */
export function WorkSection() {
  const ref = useRef(null);
  const list = useRef(null);
  const flipState = useRef(null);
  const [category, setCategory] = useState('All');
  const [hovered, setHovered] = useState(null);
  const { skill, setSkillFilter, openCase, goTo3D } = usePortfolio();
  useSectionMotion(ref);
  const shown = category === 'All' ? WORK : WORK.filter((p) => p.category === category);
  const matches = shown.filter((p) => projectUsesSkill(p, skill)).length;

  const changeCategory = (c) => {
    if (motionAllowed() && list.current) flipState.current = Flip.getState(list.current.children);
    setCategory(c);
  };

  useLayoutEffect(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, { duration: 0.9, ease: 'expo.inOut', absolute: true, onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.8 }), onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.3 }) });
    flipState.current = null;
  }, [category]);

  return (
    <section id="exhibits" ref={ref} className={ui.section} aria-labelledby="p2-work-title" onPointerLeave={() => setHovered(null)}>
      <div className={ui.inner}>
        <header className={ui.head}>
          <div>
            <span className={ui.index} data-fade>06 — Selected work</span>
            <h2 id="p2-work-title" className={ui.title} data-split="words">Things I <em>shipped.</em></h2>
          </div>
          <p className={styles.count} data-fade aria-hidden="true">({String(WORK.length).padStart(2, '0')})</p>
        </header>
        <div className={styles.toolbar} data-fade>
          <SegmentedControl label="Filter by category" options={OPTIONS} value={category} onChange={changeCategory} />
          {skill && (
            <p className={styles.skill} role="status">
              <span>Highlighting <strong>{skill}</strong> · {matches} match{matches === 1 ? '' : 'es'}</span>
              <button type="button" className={ui.link} onClick={() => setSkillFilter(null)}>Clear</button>
            </p>
          )}
        </div>
        <ol ref={list} className={styles.list}>
          {shown.map((p, i) => (
            <WorkRow key={p.id} project={p} index={i} dimmed={!projectUsesSkill(p, skill)} inMuseum={Boolean(getExhibitById(p.id))} onHover={setHovered} onOpen={openCase} onVisit={goTo3D} />
          ))}
        </ol>
      </div>
      <WorkPreview projects={WORK} activeId={hovered} />
    </section>
  );
}
