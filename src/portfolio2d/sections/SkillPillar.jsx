'use client';

import { useRef } from 'react';
import { PROJECTS } from '@/data/exhibitRegistry';
import { usePortfolio } from '../context';
import { useSpotlight } from '../hooks/usePointerFx';
import { projectUsesSkill } from './projectFilters';
import styles from './SkillsSection.module.css';

const usage = (skill) => PROJECTS.filter((p) => projectUsesSkill(p, skill)).length;

/** One bento pillar: glaze spotlight; each chip highlights the projects that use it. */
export function SkillPillar({ pillar, index, onHover }) {
  const ref = useRef(null);
  const { skill, setSkillFilter } = usePortfolio();
  useSpotlight(ref);

  const pick = (item) => {
    const next = skill === item ? null : item;
    setSkillFilter(next);
    if (next) document.getElementById('exhibits')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article
      ref={ref}
      className={styles.pillar}
      data-stagger
      style={{ '--reveal-i': index }}
      onPointerEnter={() => onHover(index)}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onHover(index)}
      onBlur={() => onHover(null)}
      aria-labelledby={`p2-pillar-${index}`}
    >
      <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
      <h3 id={`p2-pillar-${index}`} className={styles.label}>{pillar.label}</h3>
      <ul className={styles.chips}>
        {pillar.items.map((item) => {
          const n = usage(item);
          return (
            <li key={item}>
              <button
                type="button"
                className={styles.chip}
                aria-pressed={skill === item}
                onClick={() => pick(item)}
                title={n ? `Highlight the ${n} project${n === 1 ? '' : 's'} using ${item}` : `${item} — not in the six flagship exhibits`}
              >
                {item}
                {n > 0 && <span className={styles.count}>{n}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
