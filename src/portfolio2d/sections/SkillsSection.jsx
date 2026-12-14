'use client';

import { useRef, useState } from 'react';
import { SKILL_PILLARS } from '@/data/cv';
import { WORK } from '@/data/projects2d';
import { ArrowRightIcon } from '../components/icons';
import { usePortfolio } from '../context';
import { scrollToTarget } from '../motion/scrollBus';
import { useSectionMotion } from '../motion/useSectionMotion';
import { setStageHighlight } from '../stage/stageState';
import { projectUsesSkill } from './projectFilters';
import ui from './section.module.css';
import styles from './SkillsSection.module.css';

const ACCENTS = ['#1e3a8a', '#0f7a5a', '#c08a45', '#a4532d'];
const usage = (skill) => WORK.filter((p) => projectUsesSkill(p, skill)).length;

/**
 * Toolbox: four pillars as an accordion of giant rows. Hovering a pillar
 * re-glazes the 3D sphere in its accent; each chip jumps to the work list
 * with that skill highlighted.
 */
export function SkillsSection() {
  const ref = useRef(null);
  const [open, setOpen] = useState(0);
  const { goTo3D, setSkillFilter } = usePortfolio();
  useSectionMotion(ref);

  const focus = (i) => {
    setOpen(i);
    setStageHighlight(ACCENTS[i]);
  };
  const pick = (skill) => {
    setSkillFilter(skill);
    scrollToTarget('#exhibits');
  };

  return (
    <section id="skills" ref={ref} className={ui.section} aria-labelledby="p2-skills-title" onPointerLeave={() => setStageHighlight(null)}>
      <div className={ui.inner}>
        <header className={ui.head}>
          <div>
            <span className={ui.index} data-fade>02 — Toolbox</span>
            <h2 id="p2-skills-title" className={ui.title} data-split="words">Engineering <em>architecture.</em></h2>
          </div>
          <button type="button" className={ui.btnGhost} onClick={() => goTo3D('skills')} data-cursor="TELEPORT" data-fade>
            See the vitrine in 3D <ArrowRightIcon />
          </button>
        </header>
        <ol className={styles.list}>
          {SKILL_PILLARS.map((p, i) => (
            <li key={p.label} className={styles.row} data-open={open === i || undefined} style={{ '--accent': ACCENTS[i] }} onPointerEnter={() => focus(i)} data-fade={0.08 * i}>
              <button type="button" className={styles.head} aria-expanded={open === i} aria-controls={`p2-pillar-${i}`} onClick={() => focus(i)} onFocus={() => focus(i)}>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.label}>{p.label}</span>
                <span className={styles.count}>{p.items.length} tools</span>
              </button>
              <div id={`p2-pillar-${i}`} className={styles.body}>
                <ul className={styles.chips}>
                  {p.items.map((item, k) => {
                    const n = usage(item);
                    return (
                      <li key={item} style={{ '--k': k }}>
                        <button type="button" className={styles.chip} onClick={() => pick(item)} tabIndex={open === i ? 0 : -1} data-cursor={n ? 'FILTER' : undefined}>
                          {item}
                          {n > 0 && <span className={styles.uses}>{n} project{n === 1 ? '' : 's'}</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
