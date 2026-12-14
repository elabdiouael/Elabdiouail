'use client';

import { useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { motionAllowed } from '../hooks/useMotionPrefs';
import { ArchIris } from './ArchIris';

const { entranceMs, entranceSessionKey } = PORTFOLIO2D_CONFIG.motion;

function firstVisitThisSession() {
  try {
    if (!motionAllowed() || window.sessionStorage.getItem(entranceSessionKey) === '1') return false;
    window.sessionStorage.setItem(entranceSessionKey, '1');
    return true;
  } catch {
    return false;
  }
}

/**
 * Once per session: the khatam star draws itself (~entranceMs), then the
 * arch iris opens onto the atrium. Reduced motion skips it entirely.
 */
let decided = null; // module-level: Strict Mode may call the initializer twice
const shouldShow = () => {
  if (decided === null) decided = firstVisitThisSession();
  return decided;
};

export function ArchEntrance() {
  const [show, setShow] = useState(shouldShow);
  if (!show) return null;
  const done = () => {
    decided = false;
    setShow(false);
  };
  return <ArchIris direction="open" delayMs={entranceMs} onDone={done} />;
}
