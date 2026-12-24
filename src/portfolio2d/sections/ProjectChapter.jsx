'use client';

import { useEffect, useRef, useState } from 'react';
import { getWorkById } from '@/data/projects2d';
import { setStageTint } from '@/portfolio2d/components/voyage/stageState';
import { EtlDemo } from '@/portfolio2d/components/demo/EtlDemo';
import { QualityDemo } from '@/portfolio2d/components/demo/QualityDemo';
import { RadarDemo } from '@/portfolio2d/components/demo/RadarDemo';
import { VisionDemo } from '@/portfolio2d/components/demo/VisionDemo';
import { usePortfolio } from '@/portfolio2d/context';
import { ScrollTrigger } from '@/portfolio2d/motion/gsap';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { LivingText } from '@/portfolio2d/components/type/LivingText';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/ProjectChapter.module.css';

const DEMOS = { etl: EtlDemo, quality: QualityDemo, radar: RadarDemo, vision: VisionDemo };

/**
 * One project = one chapter: the story on the left, a live demo on the
 * right, its world behind. While the chapter holds the screen the demo may
 * colour that world; leaving it clears the colour.
 */
export function ProjectChapter({ chapter, hasWebGL }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const { openCase, goTo3D } = usePortfolio();
  const project = getWorkById(chapter.project);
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
      <div className={styles.grid} data-flight>
        <div className={styles.story}>
          <h2 id={`p2-${chapter.id}-title`} className={styles.title} data-lay><LivingText>{project.title}</LivingText></h2>
          <p className={styles.hook}>{chapter.hook}</p>
          <p className={ui.lead}>{chapter.story}</p>
          <ul className={styles.facts} data-deal>
            {project.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <ul className={styles.stack} aria-label="Tech stack" data-deal>
            {project.techStack.map((t) => <li key={t} className={ui.chip}>{t}</li>)}
          </ul>
          <div className={styles.actions}>
            <button type="button" className={ui.btnGhost} onClick={() => openCase(project.id)} data-bloom data-cursor="Open">Open the case study</button>
            {hasWebGL && <button type="button" className={ui.link} onClick={() => goTo3D(project.id)} data-cursor="See in 3D">See it in the 3D museum</button>}
          </div>
        </div>
        <div className={styles.demo}>
          <div data-unfold><Demo title={chapter.panelTitle} note={chapter.panelNote} active={active} /></div>
        </div>
      </div>
    </section>
  );
}
