import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { requestExhibitTeleport } from '@/lib/teleport';
import { useGameStore } from '@/store/useGameStore';
import { useVisitorStore } from '@/store/useVisitorStore';

/** Closes the dialog and brings the visitor (and the robot) in front of an exhibit. */
export function visitExhibit(id) {
  const game = useGameStore.getState();
  const stop = TOUR_STOPS.findIndex((s) => s.id === id);
  if (game.phaseBeforeRobot === 'tour' && stop >= 0) return game.startTour(stop);
  useVisitorStore.setState({ seatId: null, seatStage: null });
  requestExhibitTeleport(id);
  game.enterExplore();
  requestGalleryPointerLock();
}
