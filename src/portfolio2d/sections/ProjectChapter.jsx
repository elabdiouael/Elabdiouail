'use client';

import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { getWorkById } from '@/data/projects2d';
import { setStageTint } from '@/portfolio2d/components/background/InteractiveBackground/stageState';
import { EtlDemo } from '@/portfolio2d/components/demo/EtlDemo';
import { QualityDemo } from '@/portfolio2d/components/demo/QualityDemo';
import { RadarDemo } from '@/portfolio2d/components/demo/RadarDemo';
import { VisionDemo } from '@/portfolio2d/components/demo/VisionDemo';
import { usePortfolio } from '@/portfolio2d/context';
import { ScrollTrigger } from '@/portfolio2d/motion/gsap';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/ProjectChapter.module.css';

const DEMOS = { etl: EtlDemo, quality: QualityDemo, radar: RadarDemo, vision: VisionDemo };
const { sections, personas } = PORTFOLIO2D_CONFIG;

/**
 * One project = one chapter: the story on the left (over the sculpture), a
 * live demo on the right. While the chapter holds the screen the demo may
 * tint the shards; leaving it clears the tint.
 */
export function ProjectChapter({ chapter, hasWebGL }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const { openCase, goTo3D } = usePortfolio();
  const project = getWorkById(chapter.project);
  const index = sections.findIndex((s) => s.id === chapter.id);
  const meta = sections[index];
  const persona = personas[meta.persona];
  const Demo = DEMOS[chapter.demo];
  useSectionMotion(ref);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 55%',
      end: 'bottom 45%',
      onToggle: (self) => {
        setActive(self.isActive);
        if (!self.isActive) setStageTint(null);
      },
    });
    return () => st.kill();
  }, []);

  if (!project) return null;
  return (
    <section id={chapter.id} ref={ref} className={`${ui.section} ${styles.chapter}`} aria-labelledby={`p2-${chapter.id}-title`}>
      <div className={styles.grid}>
        <div className={styles.story}>
          <p className={ui.index} data-fade>
            {String(index).padStart(2, '0')} — {meta.title}
            <span className={styles.persona} style={{ '--c': persona.color }}>{persona.label}</span>
          </p>
          <h2 id={`p2-${chapter.id}-title`} className={styles.title} data-split>{project.title}</h2>
          <p className={styles.hook} data-fade>{chapter.hook}</p>
          <p className={ui.lead} data-fade>{chapter.story}</p>
          <ul className={styles.facts} data-fade>
            {project.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <ul className={styles.stack} aria-label="Tech stack" data-fade>
            {project.techStack.map((t) => <li key={t} className={ui.chip}>{t}</li>)}
          </ul>
          <div className={styles.actions} data-fade>
            <button type="button" className={ui.btnGhost} onClick={() => openCase(project.id)} data-cursor="VIEW CASE">Open the case study</button>
            {hasWebGL && <button type="button" className={ui.link} onClick={() => goTo3D(project.id)} data-cursor="TELEPORT">See it in the 3D museum →</button>}
          </div>
        </div>
        <div className={styles.demo} data-fade="0.15">
          <Demo title={chapter.panelTitle} note={chapter.panelNote} active={active} />
        </div>
      </div>
    </section>
  );
}
