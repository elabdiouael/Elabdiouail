'use client';

import { useEffect, useState } from 'react';
import { TOUCH_CONFIG } from '@/config/touch.config';
import { useText } from '@/hooks/useText';
import { useTouchStore } from '@/store/useTouchStore';
import styles from './SwipeUpPage.module.css';

const { swipe, giveUpMs } = TOUCH_CONFIG.focus;

/** iPhone: one swipe up scrolls the page behind this one, and Safari puts its bars away. */
export function SwipeUpPage() {
  const { touch } = useText();
  const decline = useTouchStore((s) => s.declineFocus);
  const [refused, setRefused] = useState(false);

  // Still here a moment after a real swipe: this browser keeps its bars.
  useEffect(() => {
    let timer = null;
    const onScroll = () => {
      if (window.scrollY < swipe) return;
      clearTimeout(timer);
      timer = setTimeout(() => setRefused(true), giveUpMs);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className={styles.page} role="alertdialog" aria-modal="true" aria-labelledby="focus-title" id="focus-gate">
      <div className={styles.phone} aria-hidden="true">
        <span className={styles.bars} />
        <span className={styles.finger} />
      </div>
      <div className={styles.copy}>
        <h2 id="focus-title" className={styles.title}>{refused ? touch.keepsTitle : touch.swipeTitle}</h2>
        <p className={styles.text}>{refused ? touch.keepsText : touch.swipeText}</p>
        <button type="button" className={styles.skip} onClick={decline}>{touch.skip}</button>
      </div>
    </div>
  );
}
