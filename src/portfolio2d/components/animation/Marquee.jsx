'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { getScrollVelocity } from '@/portfolio2d/motion/scrollBus';
import { gsap } from '@/portfolio2d/motion/gsap';
import styles from '@/portfolio2d/components/animation/Marquee.module.css';

const { marquee } = PORTFOLIO2D_CONFIG;

/**
 * Infinite marquee: the track holds the items twice and wraps at 50%.
 * Scroll velocity speeds it up (and can reverse it); hovering slows it down.
 */
export function Marquee({ items, reverse = false, className = '', renderItem = (x) => x }) {
  const track = useRef(null);
  const hover = useRef(false);

  useEffect(() => {
    const el = track.current;
    if (!el || !motionAllowed()) return undefined;
    let x = 0;
    const dir = reverse ? 1 : -1;
    const tick = (_, dtMs) => {
      const boost = Math.max(-marquee.maxBoost, Math.min(marquee.maxBoost, getScrollVelocity() * marquee.velocityBoost * 0.1));
      const speed = marquee.speed * (hover.current ? 0.25 : 1) * (1 + Math.abs(boost));
      const half = el.scrollWidth / 2;
      x += dir * Math.sign(boost || 1) * speed * (dtMs / 1000);
      if (half > 0) x = ((x % half) - half) % half;
      el.style.transform = `translate3d(${x}px, 0, 0)`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [reverse]);

  const list = [...items, ...items];
  return (
    <div className={`${styles.marquee} ${className}`} onPointerEnter={() => (hover.current = true)} onPointerLeave={() => (hover.current = false)}>
      <div ref={track} className={styles.track}>
        {list.map((item, i) => (
          <span key={i} className={styles.item} aria-hidden={i >= items.length || undefined}>
            {renderItem(item, i % items.length)}
          </span>
        ))}
      </div>
    </div>
  );
}
