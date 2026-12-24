'use client';

import { PROFILE, SKILL_PILLARS, TIMELINE } from '@/data/cv';
import { useText } from '@/hooks/useText';
import { CvDownload } from '@/ui/Inspect/CvDownload';
import { ModalShell } from '@/ui/Inspect/ModalShell';
import styles from './Modal.module.css';

function TimelineBody({ exhibit }) {
  const { inspect } = useText();
  return (
    <>
      <p className={styles.lead}>{exhibit.org}</p>
      <span className={styles.sectionLabel}>{inspect.steps}</span>
      <ul className={styles.list}>{exhibit.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      <span className={styles.sectionLabel}>{inspect.tools}</span>
      <ul className={styles.tags}>{exhibit.stack.map((t) => <li key={t} className={styles.tag}>{t}</li>)}</ul>
    </>
  );
}

function SkillsBody() {
  return (
    <div className={styles.pillars}>
      {SKILL_PILLARS.map((p) => (
        <section key={p.label} className={styles.pillar}>
          <h3>{p.label}</h3>
          <ul className={styles.tags}>{p.items.map((i) => <li key={i} className={styles.tag}>{i}</li>)}</ul>
        </section>
      ))}
    </div>
  );
}

function ProfileBody() {
  const { inspect } = useText();
  return (
    <>
      <p className={styles.lead}>{PROFILE.summary}</p>
      <span className={styles.sectionLabel}>{inspect.glance}</span>
      <ul className={styles.list}>
        {TIMELINE.map((t) => <li key={t.id}><strong>{t.period}</strong> — {t.role}, {t.org}</li>)}
      </ul>
    </>
  );
}

/** Biography / career / skills modal opened from the Wing A wall, the pedestal or the reception. */
export function CvModal({ exhibit }) {
  const { inspect } = useText();
  const isTimeline = exhibit.kind === 'timeline';
  const title = isTimeline ? exhibit.role : exhibit.kind === 'skills' ? inspect.pillars : PROFILE.name;
  const eyebrow = isTimeline ? `${inspect.career} · ${exhibit.period}` : `${inspect[exhibit.kind]} · ${PROFILE.title}`;

  return (
    <ModalShell labelId="cv-title" eyebrow={eyebrow} title={title}>
      {isTimeline && <TimelineBody exhibit={exhibit} />}
      {exhibit.kind === 'skills' && <SkillsBody />}
      {(exhibit.kind === 'about' || exhibit.kind === 'cvHeader') && <ProfileBody />}
      <CvDownload />
    </ModalShell>
  );
}
