'use client';

import { ROBOT } from '@/config/robot.config';
import { getExhibitById } from '@/data/exhibitRegistry';
import { ROBOT_NAME } from '@/data/robot/persona';
import { exhibitPrompt } from '@/lib/exhibitPrompt';
import { getSeat } from '@/scene/interactions/seatRegistry';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';

/** What the visitor is looking at: { label, icon, accent }, or null. Exhibits first, then seats. */
export function useGazeTarget() {
  const focusedId = useGameStore((s) => s.focusedId);
  const gazeSeatId = useVisitorStore((s) => s.gazeSeatId);
  if (focusedId === ROBOT.id) return { label: `Talk to ${ROBOT_NAME}`, icon: 'talk' };
  const exhibit = getExhibitById(focusedId);
  if (exhibit) return { label: exhibitPrompt(exhibit), icon: exhibit.kind === 'project' ? 'watch' : 'inspect', accent: exhibit.accentColor };
  return getSeat(gazeSeatId) ? { label: 'Sit & Relax', icon: 'sit' } : null;
}
