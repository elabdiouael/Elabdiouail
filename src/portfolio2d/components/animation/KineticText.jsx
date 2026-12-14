'use client';

import { useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from '@/portfolio2d/hooks/useMotionPrefs';
import styles from '@/portfolio2d/components/animation/KineticText.module.css';

const { decodeMs, decodeGlyphs } = PORTFOLIO2D_CONFIG.motion;

/**
 * mode 'roll': the label rolls up like a cylinder on hover of its nearest
 * interactive ancestor (pure CSS). mode 'decode': monospace indices briefly
 * scramble through geometric glyphs, then resolve (DOM-only, no re-render).
 */
export function KineticText({ text, mode = 'roll', className = '' }) {
  const ref = useRef(null);

  const decode = () => {
    const el = ref.current;
    if (!el || !motionAllowed()) return;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / decodeMs);
      const solved = Math.floor(t * text.length);
      el.textContent = [...text].map((ch, i) => (i < solved || ch === ' ' ? ch : decodeGlyphs[(i + Math.floor(now / 40)) % decodeGlyphs.length])).join('');
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (mode === 'decode') {
    return (
      <span ref={ref} className={`${styles.decode} ${className}`} onPointerEnter={decode} aria-label={text}>
        {text}
      </span>
    );
  }
  return (
    <span className={`${styles.roll} ${className}`} aria-label={text}>
      <span className={styles.track} aria-hidden="true">
        <span>{text}</span>
        <span>{text}</span>
      </span>
    </span>
  );
}
