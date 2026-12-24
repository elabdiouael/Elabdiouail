'use client';

import { useEffect } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useText } from '@/hooks/useText';
import { focusKind } from '@/lib/fullscreen';
import { enterLandscape, holdLandscape, releaseLandscape, stageGate } from '@/lib/landscape';
import { useGameStore } from '@/store/useGameStore';
import styles from './RotateGate.module.css';

/** Dialogs with a keyboard read better upright, so only the museum itself insists. */
const LANDSCAPE_ONLY = new Set(['explore', 'tour', 'paused']);

/** Phones: the museum waits behind this page until the phone is held sideways. */
export function RotateGate() {
  const { touch } = useText();
  const portrait = useMediaQuery('(orientation: portrait)');
  const blocked = useGameStore((s) => LANDSCAPE_ONLY.has(s.phase) && !s.isClassicView);
  const openClassicView = useGameStore((s) => s.openClassicView);

  useEffect(() => {
    if (!blocked) return undefined;
    holdLandscape();
    return releaseLandscape;
  }, [blocked]);

  const closed = portrait && blocked;
  useEffect(() => {
    stageGate.rotate = closed;
    return () => { stageGate.rotate = false; };
  }, [closed]);

  if (!closed) return null;

  return (
    <div className={styles.gate} role="alertdialog" aria-modal="true" aria-labelledby="rotate-title" id="rotate-gate">
      <div className={styles.phone} aria-hidden="true"><span className={styles.scene} /></div>
      <h2 id="rotate-title" className={styles.title}>{touch.rotateTitle}</h2>
      <p className={styles.text}>{touch.rotateText}</p>
      {focusKind() === 'api' && <button type="button" className={styles.button} onClick={enterLandscape}>{touch.rotate}</button>}
      <button type="button" className={styles.link} onClick={openClassicView}>{touch.classic}</button>
    </div>
  );
}
