'use client';

import { useLayoutEffect, useRef } from 'react';
import { LEVEL_TIERS } from '@/data/skillLevels';
import { gsap } from '@/portfolio2d/motion/gsap';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import styles from '@/portfolio2d/components/chart/ProgressLadder.module.css';

/**
 * Where I stand: the four tiers on one rail, how many skills sit in each,
 * and a marker that travels to the overall level when it scrolls in.
 */
export function ProgressLadder({ overall, skills }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (!motionAllowed()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-ladder-fill]', { scaleX: 0 }, { scaleX: 1, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } });
      gsap.fromTo('[data-ladder-pin]', { left: '0%' }, { left: `${overall}%`, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } });
    }, ref);
    return () => ctx.revert();
  }, [overall]);

  return (
    <div ref={ref} className={styles.ladder}>
      <div className={styles.rail} style={{ '--level': overall / 100 }}>
        <span className={styles.fill} data-ladder-fill />
        <span className={styles.pin} data-ladder-pin style={{ left: `${overall}%` }}>
          <span className={styles.pinLabel}>You are here · {overall}</span>
        </span>
      </div>
      <ol className={styles.tiers}>
        {LEVEL_TIERS.map((t, i) => {
          const next = LEVEL_TIERS[i + 1]?.min ?? 100;
          const count = skills.filter((s) => s.tier.id === t.id).length;
          return (
            <li key={t.id} style={{ left: `${t.min}%`, width: `${next - t.min}%` }} data-reached={overall >= t.min || undefined}>
              <span className={styles.tierName}>{t.label}</span>
              <span className={styles.tierCount}>{count ? `${count} skill${count === 1 ? '' : 's'}` : 'Behind me'}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
