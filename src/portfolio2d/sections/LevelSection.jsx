'use client';

import { useMemo, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { SKILL_PILLARS } from '@/data/cv';
import { LEVEL_SUMMARY, PILLAR_LEVELS, SKILL_LEVELS } from '@/data/skillLevels';
import { SegmentedControl } from '@/portfolio2d/components/button/SegmentedControl';
import { SkillLevelCard } from '@/portfolio2d/components/card/SkillLevelCard';
import { ProgressLadder } from '@/portfolio2d/components/chart/ProgressLadder';
import { RadarChart } from '@/portfolio2d/components/chart/RadarChart';
import { SkillMatrixTable } from '@/portfolio2d/components/table/SkillMatrixTable';
import { LostStar } from '@/portfolio2d/components/star/LostStar';
import { usePortfolio } from '@/portfolio2d/context';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { setStageTint } from '@/portfolio2d/components/voyage/stageState';
import { LivingText } from '@/portfolio2d/components/type/LivingText';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/LevelSection.module.css';

const { level, skillAccents } = PORTFOLIO2D_CONFIG;
const accentOf = (pillar) => skillAccents[Math.max(0, SKILL_PILLARS.findIndex((p) => p.label === pillar)) % skillAccents.length];
const PILLAR_OPTIONS = [{ value: 'All', label: 'All' }, ...SKILL_PILLARS.map((p) => ({ value: p.label, label: p.label.split(' ')[0] }))];
const TOP = [...SKILL_LEVELS].sort((a, b) => b.level - a.level).slice(0, level.radarTopN);

/**
 * Level: how far each skill has come. A progress ladder (where I stand
 * overall), then three views of the same data — a morphing zellige radar,
 * gauge cards and a sortable matrix — filtered by pillar. Picking a skill
 * lights up the projects that use it.
 */
export function LevelSection() {
  const ref = useRef(null);
  const [view, setView] = useState('radar');
  const [pillar, setPillar] = useState('All');
  const [hot, setHot] = useState(null);
  const { setSkillFilter } = usePortfolio();
  useSectionMotion(ref);

  const rows = useMemo(() => (pillar === 'All' ? SKILL_LEVELS : SKILL_LEVELS.filter((s) => s.pillar === pillar)), [pillar]);
  const axes = useMemo(() => (pillar === 'All' ? TOP : rows).map((s) => ({ label: s.skill, value: s.level })), [pillar, rows]);
  const accent = pillar === 'All' ? 'var(--p2-red)' : accentOf(pillar);
  const pick = (skill) => {
    setSkillFilter(skill);
    scrollToTarget('#exhibits');
  };
  const choosePillar = (p) => {
    setPillar(p);
    setStageTint(p === 'All' ? null : accentOf(p), 0.7);
  };

  return (
    <section id="level" ref={ref} className={ui.section} aria-labelledby="p2-level-title">
      <div className={ui.inner} data-flight>
        <div className={ui.head}>
          <div>
            <h2 id="p2-level-title" className={ui.title} data-lay><LivingText>Where my craft stands</LivingText></h2>
          </div>
          <dl className={styles.summary}>
            <div><dt>Overall</dt><dd>{LEVEL_SUMMARY.overall}<small>/100</small></dd></div>
            <div><dt>Skills</dt><dd>{LEVEL_SUMMARY.skills}</dd></div>
            <div><dt>Expert</dt><dd>{LEVEL_SUMMARY.expert}</dd></div>
            <div><dt>Years coding</dt><dd>{LEVEL_SUMMARY.years}+</dd></div>
          </dl>
        </div>

        <div><ProgressLadder overall={LEVEL_SUMMARY.overall} skills={SKILL_LEVELS} /></div>

        <div className={styles.toolbar}>
          <SegmentedControl label="Pillar" options={PILLAR_OPTIONS} value={pillar} onChange={choosePillar} size="sm" />
          <SegmentedControl label="View" options={level.views} value={view} onChange={setView} size="sm" />
        </div>

        {view === 'radar' && (
          <div className={styles.radarView}>
            <div className={styles.radarBox}>
              <RadarChart axes={axes} accent={accent} active={hot} onActive={setHot} />
              <LostStar id="radar" className={styles.star} />
            </div>
            <ul className={styles.pillars}>
              {PILLAR_LEVELS.map((p) => (
                <li key={p.pillar} style={{ '--accent': accentOf(p.pillar) }} data-on={pillar === p.pillar || undefined}>
                  <button type="button" onClick={() => choosePillar(pillar === p.pillar ? 'All' : p.pillar)} aria-pressed={pillar === p.pillar}>
                    <span className={styles.pillarName}>{p.pillar}</span>
                    <span className={styles.pillarBar}><span style={{ width: `${p.level}%` }} /></span>
                    <span className={styles.pillarNum}>{p.level}</span>
                  </button>
                </li>
              ))}
              <li className={styles.hint}>{pillar === 'All' ? `Top ${level.radarTopN} skills, pick a pillar to zoom in` : `${rows.length} skills in ${pillar}`}</li>
            </ul>
          </div>
        )}

        {view === 'cards' && (
          <ul className={styles.cards}>
            {[...rows].sort((a, b) => b.level - a.level).map((s) => <SkillLevelCard key={s.skill} data={s} accent={accentOf(s.pillar)} onPick={pick} />)}
          </ul>
        )}

        {view === 'table' && <SkillMatrixTable rows={rows} accentOf={accentOf} onPick={pick} />}
      </div>
    </section>
  );
}
