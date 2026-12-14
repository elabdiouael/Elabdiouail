'use client';

import { useEffect, useRef } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { finePointer } from '@/portfolio2d/hooks/useMotionPrefs';
import { gsap } from '@/portfolio2d/motion/gsap';
import { ProjectPreview } from '@/portfolio2d/components/preview/ProjectPreview';
import styles from '@/portfolio2d/components/preview/WorkPreview.module.css';

const { work } = PORTFOLIO2D_CONFIG;

/**
 * Cursor-following preview card for the work list (fine pointers only): it
 * trails the pointer, tilts with horizontal speed, and cross-fades between
 * the projects' videos / animated previews (only the active one plays).
 */
export function WorkPreview({ projects, activeId }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer()) return undefined;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const goal = { ...pos };
    const onMove = (e) => {
      goal.x = e.clientX;
      goal.y = e.clientY;
    };
    const tick = () => {
      const dx = goal.x - pos.x;
      pos.x += dx * work.previewLerp;
      pos.y += (goal.y - pos.y) * work.previewLerp;
      const tilt = Math.max(-work.maxTiltDeg, Math.min(work.maxTiltDeg, dx * work.tiltPerPx));
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div ref={ref} className={styles.preview} data-on={activeId ? true : undefined} aria-hidden="true">
      {projects.map((p) => (
        <div key={p.id} className={styles.previewLayer} data-on={p.id === activeId || undefined} style={{ '--accent': p.accentColor }}>
          <ProjectPreview project={p} active={p.id === activeId} />
        </div>
      ))}
    </div>
  );
}
