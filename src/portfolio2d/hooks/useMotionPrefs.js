'use client';

import { useSyncExternalStore } from 'react';

const QUERIES = { reduced: '(prefers-reduced-motion: reduce)', coarse: '(pointer: coarse)' };

function subscribe(onChange) {
  const lists = Object.values(QUERIES).map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener('change', onChange));
  return () => lists.forEach((l) => l.removeEventListener('change', onChange));
}

const snapshot = () => `${window.matchMedia(QUERIES.reduced).matches ? 1 : 0}${window.matchMedia(QUERIES.coarse).matches ? 1 : 0}`;

/** { reduced, coarse }: reduced motion preference and touch-style pointer (live). */
export function useMotionPrefs() {
  const s = useSyncExternalStore(subscribe, snapshot, () => '00');
  return { reduced: s[0] === '1', coarse: s[1] === '1' };
}

/** Non-hook check for event handlers / RAF loops. */
export function motionAllowed() {
  return typeof window !== 'undefined' && !window.matchMedia(QUERIES.reduced).matches;
}

export function finePointer() {
  return typeof window !== 'undefined' && !window.matchMedia(QUERIES.coarse).matches;
}
