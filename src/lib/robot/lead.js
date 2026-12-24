import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { requestExhibitTeleport, requestTeleport } from '@/lib/teleport';
import { useGameStore } from '@/store/useGameStore';
import { currentStop, nextStop, useGuideStore } from '@/store/useGuideStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { destinationOf } from './destination';
import { sayGuideLine } from './say';

/** Closes any dialog and puts the visitor on their feet; the button press is a user gesture, so walking resumes at once. */
export function backToWalking() {
  useVisitorStore.setState({ seatId: null, seatStage: null });
  useGameStore.getState().enterExplore();
  requestGalleryPointerLock();
}

/** Zelli walks ahead to one or more places: 'visit:<exhibit id>' or 'room:<room>'. */
export function leadTo(codes) {
  const stops = codes.map(destinationOf).filter(Boolean);
  if (!stops.length) return;
  backToWalking();
  useGuideStore.getState().begin(stops);
  sayGuideLine('start', stops[0]);
}

/** On to the next stop, or the end of the walk. */
export function leadOn() {
  const guide = useGuideStore.getState();
  const next = nextStop(guide);
  if (!next) return endGuide('finish');
  guide.advance();
  return sayGuideLine('start', next);
}

/** Skips the walk: the visitor stands in front of the stop at once. */
export function jumpAhead() {
  const guide = useGuideStore.getState();
  const stop = currentStop(guide);
  if (guide.stage !== 'lead') return;
  useVisitorStore.setState({ seatId: null, seatStage: null });
  if (stop.type === 'room') requestTeleport(stop.target);
  else requestExhibitTeleport(stop.target);
  sayGuideLine('jump');
}

export function toggleHand() {
  const { stage, hand, setHand } = useGuideStore.getState();
  if (stage !== 'lead') return;
  setHand(!hand);
  if (!hand) sayGuideLine('hand');
}

/** `line` = 'finish' after the last stop, 'stop' when the visitor would rather walk alone. */
export function endGuide(line = 'stop') {
  if (!useGuideStore.getState().stage) return;
  useGuideStore.getState().end();
  sayGuideLine(line);
}
