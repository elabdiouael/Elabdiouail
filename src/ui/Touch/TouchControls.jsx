'use client';

import { useRef } from 'react';
import { pickExhibitAt } from '@/hooks/useFocusRaycast';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { TouchActions } from './TouchActions';
import { TouchSeatBar } from './TouchSeatBar';
import { useTouchGestures } from './useTouchGestures';
import styles from './TouchControls.module.css';

/** A tap opens the exhibit (or greets the robot) right under the finger. */
function openTapped(x, y) {
  const id = pickExhibitAt((x / window.innerWidth) * 2 - 1, 1 - (y / window.innerHeight) * 2);
  if (id) useGameStore.getState().openInspect(id);
}

/** Joystick, look surface and thumb buttons while walking on a phone or tablet. */
export function TouchControls() {
  const exploring = useGameStore((s) => s.phase === 'explore' && !s.isClassicView);
  return exploring ? <Controls /> : null;
}

function Controls() {
  const surface = useRef(null);
  const base = useRef(null);
  const knob = useRef(null);
  const seated = useVisitorStore((s) => Boolean(s.seatId));
  useTouchGestures({ surface, base, knob, onTap: openTapped });

  return (
    <>
      <div ref={surface} className={styles.surface} data-touch-surface>
        <div ref={base} className={styles.stick} hidden={seated}>
          <div ref={knob} className={styles.knob} />
        </div>
      </div>
      {seated ? <TouchSeatBar /> : <TouchActions />}
    </>
  );
}
