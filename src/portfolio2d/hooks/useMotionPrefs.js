'use client';

import { useSyncExternalStore } from 'react';
import { motionChoice, onMotionChoice } from '@/lib/motionChoice';

const QUERIES = { reduced: '(prefers-reduced-motion: reduce)', coarse: '(pointer: coarse)' };
const matches = (name) => window.matchMedia(QUERIES[name]).matches;

function subscribe(onChange) {
  const lists = Object.values(QUERIES).map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener('change', onChange));
  const off = onMotionChoice(onChange);
  return () => {
    lists.forEach((l) => l.removeEventListener('change', onChange));
    off();
  };
}

/** Non-hook check for event handlers / RAF loops: the visitor's own choice first, then the setting of the device. */
export function motionAllowed() {
  return typeof window !== 'undefined' && (!matches('reduced') || motionChoice() === 'on');
}

export function finePointer() {
  return typeof window !== 'undefined' && !matches('coarse');
}

const snapshot = () => [!motionAllowed(), matches('coarse'), matches('reduced')].map(Number).join('');

/** { reduced, coarse, asked }: less motion wanted, touch-style pointer, and whether the device asks for less motion (all live). */
export function useMotionPrefs() {
  const s = useSyncExternalStore(subscribe, snapshot, () => '000');
  return { reduced: s[0] === '1', coarse: s[1] === '1', asked: s[2] === '1' };
}
