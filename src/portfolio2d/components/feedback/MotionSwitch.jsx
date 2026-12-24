'use client';

import { useEffect, useState } from 'react';
import { chooseMotion } from '@/lib/motionChoice';
import { useMotionPrefs } from '@/portfolio2d/hooks/useMotionPrefs';
import styles from '@/portfolio2d/components/feedback/MotionSwitch.module.css';

/**
 * Shown only when the device asks for less motion: on a computer it says why the worlds stand still and
 * offers to play the voyage all the same; once it plays, on any device, it can be stopped again.
 */
export function MotionSwitch() {
  const { reduced, coarse, asked } = useMotionPrefs();
  const [closed, setClosed] = useState(false);

  // The page's own styles follow the choice; the museum keeps to the device.
  useEffect(() => {
    if (!asked || reduced) return undefined;
    document.documentElement.dataset.motion = 'on';
    return () => delete document.documentElement.dataset.motion;
  }, [asked, reduced]);

  if (!asked || closed || (coarse && reduced)) return null; // a phone is asked at the door (BoardingCard)
  if (!reduced) {
    return <button type="button" className={styles.stop} onClick={() => chooseMotion(null)}>Stop the motion</button>;
  }
  return (
    <aside className={styles.note} aria-label="Motion">
      <p>Reduce Motion is on in your computer, so the voyage stands still.</p>
      <div className={styles.actions}>
        <button type="button" className={styles.play} onClick={() => chooseMotion('on')}>Play the voyage</button>
        <button type="button" className={styles.keep} onClick={() => setClosed(true)}>Keep it still</button>
      </div>
    </aside>
  );
}
