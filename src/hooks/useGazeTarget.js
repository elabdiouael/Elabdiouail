'use client';

import { ROBOT } from '@/config/robot.config';
import { getExhibitById } from '@/data/exhibitRegistry';
import { exhibitPrompt } from '@/lib/exhibitPrompt';
import { useText } from './useText';
import { getSeat } from '@/scene/interactions/seatRegistry';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';

/** What the visitor is looking at: { label, icon, accent }, or null. Exhibits first, then seats. */
export function useGazeTarget() {
  const { prompts } = useText();
  const focusedId = useGameStore((s) => s.focusedId);
  const gazeSeatId = useVisitorStore((s) => s.gazeSeatId);
  if (focusedId === ROBOT.id) return { label: prompts.talk, icon: 'talk' };
  const exhibit = getExhibitById(focusedId);
  if (exhibit) return { label: exhibitPrompt(exhibit, prompts), icon: exhibit.kind === 'project' ? 'watch' : 'inspect', accent: exhibit.accentColor };
  const seat = getSeat(gazeSeatId);
  if (seat?.context === 'carpet') return { label: prompts.carpet, icon: 'fly' };
  return seat ? { label: prompts.seat, icon: 'sit' } : null;
}
