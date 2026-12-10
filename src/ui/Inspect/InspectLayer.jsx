'use client';

import { getExhibitById } from '@/data/exhibitRegistry';
import { useGameStore } from '@/store/useGameStore';
import { CvModal } from '@/ui/Inspect/CvModal';
import { TerminalModal } from '@/ui/Inspect/TerminalModal';
import { TheaterModal } from '@/ui/Inspect/TheaterModal';

/** Opens the theater (projects) or CV modal for the exhibit being inspected. */
export function InspectLayer() {
  const inspectId = useGameStore((s) => s.inspectId);
  const exhibit = getExhibitById(inspectId);
  if (!exhibit) return null;
  if (exhibit.kind === 'project') return <TheaterModal key={exhibit.id} exhibit={exhibit} />;
  if (exhibit.kind === 'terminal') return <TerminalModal key={exhibit.id} exhibit={exhibit} />;
  return <CvModal key={exhibit.id} exhibit={exhibit} />;
}
