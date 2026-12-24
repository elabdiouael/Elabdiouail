'use client';

import { useEffect } from 'react';
import { ROBOT } from '@/config/robot.config';
import { stageGate } from '@/lib/landscape';
import { useGameStore } from '@/store/useGameStore';
import { useRobotStore } from '@/store/useRobotStore';

const CHECK_MS = 100;

/** Once the visitor stands inside (a phone: turned sideways), Zelli steps forward and asks where to go. */
export function useWelcome() {
  const expecting = useRobotStore((s) => s.expecting);
  const inside = useGameStore((s) => s.phase === 'explore' && s.sceneReady && !s.isClassicView);

  useEffect(() => {
    if (!expecting || !inside) return undefined;
    let since = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      if (stageGate.rotate || stageGate.focus) since = now;
      if (now - since < ROBOT.welcome.delayMs) return;
      useRobotStore.getState().welcome();
      useGameStore.getState().openRobot();
    }, CHECK_MS);
    return () => clearInterval(timer);
  }, [expecting, inside]);

  // Whoever does something else first is not interrupted, and the question is asked only once.
  useEffect(() => useGameStore.subscribe(({ phase }, prev) => {
    if (phase === prev.phase) return;
    if (['inspect', 'robot', 'tour'].includes(phase)) useRobotStore.setState({ expecting: false });
    if (prev.phase === 'robot' && useRobotStore.getState().view === 'welcome') useRobotStore.setState({ view: 'chat' });
  }), []);
}
