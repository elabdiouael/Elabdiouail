'use client';

import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { DOORS } from '@/data/chapterContent';
import { LostStar } from '@/portfolio2d/components/star/LostStar';
import { usePortfolio } from '@/portfolio2d/context';
import { useSectionMotion } from '@/portfolio2d/motion/useSectionMotion';
import { ScrollTrigger } from '@/portfolio2d/motion/gsap';
import { finePointer } from '@/portfolio2d/hooks/useMotionPrefs';
import { useTilt3D } from '@/portfolio2d/hooks/usePointerFx';
import { LivingText } from '@/portfolio2d/components/type/LivingText';
import ui from '@/portfolio2d/sections/section.module.css';
import styles from '@/portfolio2d/sections/DoorsSection.module.css';

const { personas } = PORTFOLIO2D_CONFIG;
/** The door one of the lost stars hides behind. */
const STAR_DOOR = 'build';

/** Three worlds above, three doors below: role, build, workshop. Each prefills the contact form. */
export function DoorsSection() {
  const ref = useRef(null);
  useSectionMotion(ref);
  return (
    <section id="doors" ref={ref} className={`${ui.section} ${styles.doors}`} aria-labelledby="p2-doors-title">
      <div className={ui.inner} data-flight>
        <h2 id="p2-doors-title" className={ui.title} data-lay><LivingText>Three ways in</LivingText></h2>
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
  // No pointer to push it: under a finger's scroll the door opens as it comes up.
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (finePointer()) return undefined;
    const st = ScrollTrigger.create({ trigger: ref.current, start: 'top 55%', end: 'bottom 25%', onToggle: (self) => setOpen(self.isActive) });
    return () => st.kill();
  }, []);
  const p = personas[door.persona];
  return (
    <div>
    <article ref={ref} className={styles.door} data-hologram data-open={open || undefined} style={{ '--c': p.color }}>
      <span className={styles.arch} aria-hidden="true"><i className={styles.leaf} /><i className={styles.leaf} /></span>
      {door.id === STAR_DOOR && <LostStar id="door" className={styles.star} />}
      <p className={styles.who}>{p.label}</p>
      <h3 className={styles.name}>{door.title}</h3>
      <p className={styles.line}>{door.line}</p>
      <ul className={styles.points}>{door.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
      <button type="button" className={styles.cta} data-bloom onClick={() => openDoor(door.subject)} data-cursor="Knock">{door.cta}</button>
    </article>
    </div>
  );
}
