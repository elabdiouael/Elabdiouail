'use client';

import { useLayoutEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap } from '@/portfolio2d/motion/gsap';
import { KhatamStar } from '@/portfolio2d/components/brand/zellige/KhatamStar';
import styles from '@/portfolio2d/sections/ManifestoSection.module.css';

/** `*word*` marks an accent word (serif italic); punctuation stays glued. */
const WORDS = PORTFOLIO2D_CONFIG.manifesto.split(' ').map((raw) => {
  const accent = /^\*.*\*[.,—:;!?]*$/.test(raw);
  return { text: raw.replace(/\*/g, ''), accent };
});

/**
 * Pinned manifesto: the paragraph sits still while each word lights up in
 * reading order as you scroll; accent words land in brass serif italic and
 * the khatam rotates with the scroll.
 */
export function ManifestoSection() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!motionAllowed()) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top top', end: '+=140%', pin: true, scrub: 0.6 } });
      tl.fromTo('[data-word]', { opacity: 0.1 }, { opacity: 1, ease: 'none', stagger: 0.12 }, 0)
        .fromTo('[data-accent]', { y: 18, filter: 'blur(6px)' }, { y: 0, filter: 'blur(0px)', ease: 'none', stagger: 0.6 }, 0)
        .fromTo(`.${styles.star}`, { rotate: -90, scale: 0.6 }, { rotate: 180, scale: 1, ease: 'none' }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="manifesto" ref={ref} className={styles.manifesto} aria-label="Manifesto">
      <div className={styles.inner}>
        <span className={styles.label}><span className={styles.star}><KhatamStar size={44} /></span>Manifesto</span>
        <p className={styles.text}>
          {WORDS.map((w, i) => (
            <span key={i} className={w.accent ? styles.accent : styles.word} data-word data-accent={w.accent || undefined}>
              {w.text}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
