'use client';

import { useEffect, useRef } from 'react';
import { fillIn } from '@/data/ui';
import { LOST_STARS } from '@/data/stars';
import { useText } from '@/hooks/useText';
import { useGameStore } from '@/store/useGameStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useStarStore } from '@/store/useStarStore';
import { StarList } from './StarList';
import { StarMeter } from './StarMeter';
import styles from './StarOverlay.module.css';

const close = () => useStarStore.getState().setOpen(false);

/** The card with the hints for the lost stars (O). The museum is paused behind it. */
export function StarOverlay() {
  const { stars, map } = useText();
  const language = useLanguageStore((s) => s.language);
  const { open, found } = useStarStore();
  const visible = useGameStore((s) => s.phase === 'paused') && open;
  const button = useRef(null);

  useEffect(() => {
    if (!visible) return undefined;
    button.current?.focus();
    const onKey = (e) => {
      if (e.code !== 'Escape' && e.code !== 'KeyO') return;
      e.preventDefault();
      e.stopPropagation();
      close();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [visible]);

  if (!visible) return null;
  const whole = found.length === LOST_STARS.length;
  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-labelledby="lost-stars-title">
      <div className={styles.sheet}>
        <header className={styles.head}>
          <StarMeter count={found.length} size={64} />
          <div>
            <h2 id="lost-stars-title">{stars.title}</h2>
            <p>{fillIn(stars.count, { n: found.length })}</p>
          </div>
          <button ref={button} type="button" className={styles.close} onClick={close}>{map.close} <kbd>O</kbd></button>
        </header>
        <p className={styles.help}>{whole ? stars.done : stars.help}</p>
        <StarList found={found} text={stars} language={language} />
        {whole && <button type="button" className={styles.again} onClick={useStarStore.getState().hideAgain}>{stars.again}</button>}
      </div>
    </div>
  );
}
