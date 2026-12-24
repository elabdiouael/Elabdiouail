'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { VOYAGE } from '@/config/voyage.config';
import { stageState } from '@/portfolio2d/components/voyage/stageState';
import { gsap } from '@/portfolio2d/motion/gsap';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import styles from '@/portfolio2d/components/hud/Hud.module.css';

const { sections } = PORTFOLIO2D_CONFIG;
const LAST = sections.length - 1;

/** The route: one small world per chapter (click to fly there) and the ship, exactly where the scroll has it. */
export function HudRoute({ index }) {
  const ship = useRef(null);

  useEffect(() => {
    let shown = -1;
    const tick = () => {
      if (Math.abs(stageState.goal - shown) < 0.002) return;
      shown = stageState.goal;
      ship.current.style.setProperty('--at', shown / LAST);
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <nav className={styles.route} aria-label="Chapters">
      <div ref={ship} className={styles.line}>
        {sections.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={styles.stop}
            style={{ '--i': i / LAST, '--world': VOYAGE.worlds[s.id].accent }}
            onClick={() => scrollToTarget(`#${s.id}`)}
            aria-label={s.label}
            aria-current={i === index ? 'step' : undefined}
            data-cursor={s.label}
          />
        ))}
        <svg className={styles.ship} viewBox="0 0 20 14" aria-hidden="true"><path d="M20 7 2 14l3.4-7L2 0z" /></svg>
      </div>
      <p key={index} className={styles.where}>{sections[index].label}</p>
    </nav>
  );
}
