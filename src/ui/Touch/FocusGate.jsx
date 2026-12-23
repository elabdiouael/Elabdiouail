'use client';

import { useEffect } from 'react';
import { useImmersive } from '@/hooks/useImmersive';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { focusKind } from '@/lib/fullscreen';
import { enterLandscape, stageGate } from '@/lib/landscape';
import { useGameStore } from '@/store/useGameStore';
import { useTouchStore } from '@/store/useTouchStore';
import { SwipeUpPage } from './SwipeUpPage';

const IN_MUSEUM = new Set(['explore', 'tour']);

/**
 * Focus mode follows the phone: turned sideways, the museum takes the whole screen.
 * Android does it by itself; iPhone needs one swipe up (SwipeUpPage).
 */
export function FocusGate() {
  const landscape = useMediaQuery('(orientation: landscape)');
  const inMuseum = useGameStore((s) => IN_MUSEUM.has(s.phase) && !s.isClassicView);
  const immersive = useImmersive();
  const wanted = useTouchStore((s) => s.wanted);
  const runway = useTouchStore((s) => s.runway);
  const { phoneTurned, focusReached, setRunway } = useTouchStore.getState();

  useEffect(() => {
    if (landscape) phoneTurned();
  }, [landscape, phoneTurned]);

  const missing = landscape && inMuseum && wanted && !immersive;
  useEffect(() => {
    if (missing && focusKind() === 'api') enterLandscape().then(focusReached);
  }, [missing, focusReached]);
  useEffect(() => {
    if (immersive && landscape && inMuseum) focusReached();
  }, [immersive, landscape, inMuseum, focusReached]);

  const open = missing && focusKind() === 'swipe';
  useEffect(() => {
    if (open) setRunway(true);
    stageGate.focus = open;
    return () => { stageGate.focus = false; };
  }, [open, setRunway]);

  // The page keeps its length afterwards: Safari brings its bars back on a page that cannot scroll.
  useEffect(() => {
    document.documentElement.classList.toggle('focus-runway', runway);
    if (!runway) window.scrollTo(0, 0);
  }, [runway]);
  useEffect(() => () => {
    document.documentElement.classList.remove('focus-runway');
    setRunway(false);
    window.scrollTo(0, 0);
  }, [setRunway]);

  return open ? <SwipeUpPage /> : null;
}
