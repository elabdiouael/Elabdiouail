'use client';

import { useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { DOORS } from '@/data/chapterContent';
import { usePortfolio } from '@/portfolio2d/context';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { useTilt3D } from '@/portfolio2d/hooks/usePointerFx';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/DoorsSection.module.css';

const { personas } = PORTFOLIO2D_CONFIG;

/** Three arches in the shards, three doors on screen: role, build, workshop. Each prefills the contact form. */
export function DoorsSection() {
  const ref = useRef(null);
  useSectionMotion(ref);
  return (
    <section id="doors" ref={ref} className={`${ui.section} ${styles.doors}`} aria-labelledby="p2-doors-title">
      <div className={ui.inner}>
        <p className={ui.index} data-fade>09 — Pick a door</p>
        <h2 id="p2-doors-title" className={ui.title} data-split>Three ways <em>in.</em></h2>
        <div className={styles.grid}>
          {DOORS.map((d, i) => <Door key={d.id} door={d} delay={i * 0.08} />)}
        </div>
      </div>
    </section>
  );
}

function Door({ door, delay }) {
  const ref = useRef(null);
  const { openDoor } = usePortfolio();
  useTilt3D(ref);
  const p = personas[door.persona];
  return (
    <div data-fade={delay}>
    <article ref={ref} className={styles.door} style={{ '--c': p.color }}>
      <span className={styles.arch} aria-hidden="true" />
      <p className={styles.who}>{p.label}</p>
      <h3 className={styles.name}>{door.title}</h3>
      <p className={styles.line}>{door.line}</p>
      <ul className={styles.points}>{door.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
      <button type="button" className={styles.cta} onClick={() => openDoor(door.subject)} data-cursor="KNOCK">{door.cta} →</button>
    </article>
    </div>
  );
}
