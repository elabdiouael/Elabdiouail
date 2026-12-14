'use client';

import { useRef } from 'react';
import { LevelGauge } from '@/portfolio2d/components/chart/LevelGauge';
import { useTilt3D } from '@/portfolio2d/hooks/usePointerFx';
import styles from '@/portfolio2d/components/card/SkillLevelCard.module.css';

/** A skill as a tilting glazed tile: gauge, tier badge, years of practice and projects that use it. */
export function SkillLevelCard({ data, accent, onPick }) {
  const ref = useRef(null);
  useTilt3D(ref);
  return (
    <li>
      <button ref={ref} type="button" className={styles.card} style={{ '--accent': accent }} data-tier={data.tier.id} onClick={() => onPick(data.skill)} data-cursor={data.projects ? 'FILTER' : undefined} aria-label={`${data.skill}: ${data.level}%, ${data.tier.label}. Show projects using it`}>
        <span className={styles.glaze} aria-hidden="true" />
        <span className={styles.top}>
          <LevelGauge value={data.level} accent={accent} size={88} label={`${data.skill} level`} />
          <span className={styles.tier}>{data.tier.label}</span>
        </span>
        <span className={styles.name}>{data.skill}</span>
        <span className={styles.meta}>
          <span>{data.years}+ yr{data.years > 1 ? 's' : ''}</span>
          <span>{data.projects} project{data.projects === 1 ? '' : 's'}</span>
        </span>
      </button>
    </li>
  );
}
