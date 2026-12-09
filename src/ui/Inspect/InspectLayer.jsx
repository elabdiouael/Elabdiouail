'use client';

import { getExhibitById } from '@/data/exhibitRegistry';
import { useGameStore } from '@/store/useGameStore';
import { CvModal } from '@/ui/Inspect/CvModal';
import { TheaterModal } from '@/ui/Inspect/TheaterModal';

/** Opens the theater (projects) or CV modal for the exhibit being inspected. */
export function InspectLayer() {
  const inspectId = useGameStore((s) => s.inspectId);
  const exhibit = getExhibitById(inspectId);
  if (!exhibit) return null;
  return exhibit.kind === 'project'
    ? <TheaterModal key={exhibit.id} exhibit={exhibit} />
    : <CvModal key={exhibit.id} exhibit={exhibit} />;
}
