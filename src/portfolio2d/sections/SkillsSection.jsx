'use client';

import { useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { SKILL_PILLARS } from '@/data/cv';
import { ArrowRightIcon } from '../components/icons';
import { KineticText } from '../components/KineticText';
import { usePortfolio } from '../context';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SkillPillar } from './SkillPillar';
import motion from '../components/motion.module.css';
import ui from './section.module.css';
import styles from './SkillsSection.module.css';

const { nodes, links } = PORTFOLIO2D_CONFIG.skills;

/** Skills bento: the four pillars of the 3D vitrine, wired by drafting lines that light up on hover. */
export function SkillsSection() {
  const ref = useRef(null);
  const [hover, setHover] = useState(null);
  const { goTo3D } = usePortfolio();
  useScrollReveal(ref);

  return (
    <section id="skills" ref={ref} className={ui.section} aria-labelledby="p2-skills-title">
      <div className={`${ui.inner} ${motion.reveal}`} data-reveal>
        <header className={ui.head}>
          <div>
            <span className={ui.index} data-stagger><KineticText mode="decode" text="05 // VITRINE" /></span>
            <h2 id="p2-skills-title" className={ui.title} data-stagger>Engineering architecture.</h2>
            <p className={ui.lead} data-stagger>Pick a skill to highlight the exhibits that use it.</p>
          </div>
          <button type="button" className={ui.btnGhost} onClick={() => goTo3D('skills')} data-cursor="TELEPORT" data-stagger>
            See the vitrine in 3D <ArrowRightIcon />
          </button>
        </header>
        <div className={styles.bento}>
          <svg className={styles.wires} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {links.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
                pathLength="1"
                className={styles.wire}
                data-lit={hover === a || hover === b || undefined}
              />
            ))}
          </svg>
          {SKILL_PILLARS.map((p, i) => <SkillPillar key={p.label} pillar={p} index={i} onHover={setHover} />)}
        </div>
      </div>
    </section>
  );
}
