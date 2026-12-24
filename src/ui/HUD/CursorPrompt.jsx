'use client';

import { useEffect, useRef } from 'react';
import { useGazeTarget } from '@/hooks/useGazeTarget';
import styles from './Crosshair.module.css';
import { PromptIcon } from './PromptIcon';

/** With the cursor free: what a click would open, written next to the cursor. */
export function CursorPrompt() {
  const target = useGazeTarget();
  const box = useRef(null);

  useEffect(() => {
    const follow = ({ clientX, clientY }) => { box.current.style.transform = `translate(${clientX}px, ${clientY}px)`; };
    document.addEventListener('mousemove', follow);
    return () => document.removeEventListener('mousemove', follow);
  }, []);

  const clickable = Boolean(target);
  useEffect(() => {
    const canvas = document.querySelector('canvas[data-gallery-canvas="true"]');
    if (!canvas || !clickable) return undefined;
    canvas.style.cursor = 'pointer';
    return () => { canvas.style.cursor = ''; };
  }, [clickable]);

  return (
    <div ref={box} className={styles.atCursor} aria-hidden="true" style={target?.accent ? { '--reticle-accent': target.accent } : undefined}>
      <span className={`${styles.prompt} ${target ? styles.promptVisible : ''}`}>
        {target && <PromptIcon name={target.icon} className={styles.icon} />}
        {target?.label}
      </span>
    </div>
  );
}
