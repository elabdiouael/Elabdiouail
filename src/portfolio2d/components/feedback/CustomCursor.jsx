'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { finePointer, motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import styles from '@/portfolio2d/components/feedback/CustomCursor.module.css';

const { cursorLerp } = PORTFOLIO2D_CONFIG.hover;

/**
 * Precision dot + damped khatam-diamond reticle (fine pointers only). Moves
 * via direct DOM transforms in one RAF loop; morphs into a pill label over
 * any element carrying `data-cursor="VIEW CASE"` etc.
 */
export function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!finePointer()) return undefined;
    document.documentElement.classList.add('p2-cursor');
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;
    const loop = () => {
      const k = motionAllowed() ? cursorLerp : 1;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const onOver = (e) => {
      const hit = e.target.closest?.('[data-cursor], a, button, [role="button"], input, textarea');
      const text = hit?.getAttribute('data-cursor') || '';
      ring.current.dataset.state = text ? 'label' : hit ? 'hover' : 'idle';
      label.current.textContent = text;
    };
    const onLeave = () => {
      target.x = target.y = -100;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('p2-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className={styles.layer} aria-hidden="true">
      <div ref={ring} className={styles.ring} data-state="idle">
        <span className={styles.diamond} />
        <span ref={label} className={styles.label} />
      </div>
      <div ref={dot} className={styles.dot} />
    </div>
  );
}
