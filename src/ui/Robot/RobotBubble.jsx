'use client';

import { useEffect, useRef } from 'react';
import { ROBOT } from '@/config/robot.config';
import { robotPose } from '@/lib/robot/robotPose';
import { useRobotStore } from '@/store/useRobotStore';
import styles from './RobotBubble.module.css';

/** Speech bubble riding above the robot's fez; docks by its button when it is out of view. */
export function RobotBubble() {
  const bubble = useRobotStore((s) => s.bubble);
  const ref = useRef(null);

  useEffect(() => {
    if (!bubble) return undefined;
    const timer = setTimeout(() => useRobotStore.getState().hush(), ROBOT.bubble.seconds * 1000);
    let raf = 0;
    const track = () => {
      const el = ref.current;
      if (el) {
        const { screen } = robotPose;
        const { margin } = ROBOT.bubble;
        el.dataset.docked = String(!screen.visible);
        if (screen.visible) {
          const half = el.offsetWidth / 2 + margin;
          const x = Math.min(window.innerWidth - half, Math.max(half, screen.x));
          const y = Math.max(el.offsetHeight + margin, screen.y);
          el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
        } else el.style.transform = '';
      }
      raf = requestAnimationFrame(track);
    };
    raf = requestAnimationFrame(track);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [bubble]);

  return (
    <div className={styles.live} aria-live="polite">
      {bubble && (
        <div ref={ref} key={bubble.id} className={styles.anchor}>
          <p className={styles.bubble}>{bubble.text}</p>
        </div>
      )}
    </div>
  );
}
