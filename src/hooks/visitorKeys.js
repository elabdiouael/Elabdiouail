import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { ROBOT } from '@/config/robot.config';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { endGuide, jumpAhead, leadOn, toggleHand } from '@/lib/robot/lead';
import { CINEMA_PROJECTS, getSeat } from '@/scene/interactions/seatRegistry';
import { useGuideStore } from '@/store/useGuideStore';
import { useVisitorStore } from '@/store/useVisitorStore';

const has = (list, code) => Array.isArray(list) && list.includes(code);
const MOVE_KEYS = ['forward', 'backward', 'left', 'right'];

/** Sits on the seat under the gaze. Returns true when it did. */
export function sitOnGazedSeat() {
  const visitor = useVisitorStore.getState();
  const seat = getSeat(visitor.gazeSeatId);
  if (!seat || visitor.seatId) return false;
  visitor.sit(seat.id);
  return true;
}

/** While Zelli leads: hold its hand (H), skip the walk (J), next stop (G), walk alone (X). */
function handleGuideKey(code) {
  const { stage } = useGuideStore.getState();
  const k = ROBOT.guide.keys;
  if (!stage) return false;
  if (has(k.stop, code)) return endGuide(), true;
  if (stage === 'there' && has(k.next, code)) return leadOn(), true;
  if (stage === 'lead' && has(k.hand, code)) return toggleHand(), true;
  if (stage === 'lead' && has(k.jump, code)) return jumpAhead(), true;
  return false;
}

/**
 * Visitor keys while exploring: sit / stand (E, Space, WASD), crouch (C),
 * avatar (V), and cinema-seat controls (←/→ switch film, Enter watch).
 * Returns 'consume' to stop further handling, 'pass' otherwise.
 */
export function handleVisitorKey(code, store) {
  const visitor = useVisitorStore.getState();
  const k = VISITOR_CONFIG.keys;
  const move = INTERACTION_CONFIG.keys;
  if (handleGuideKey(code)) return 'consume';

  if (visitor.seatId) {
    const seat = getSeat(visitor.seatId);
    if (seat?.context === 'cinema' && visitor.seatStage === 'seated') {
      if (has(k.cinemaPrev, code)) return visitor.cycleCinema(-1, CINEMA_PROJECTS.length), 'consume';
      if (has(k.cinemaNext, code)) return visitor.cycleCinema(1, CINEMA_PROJECTS.length), 'consume';
      if (has(k.cinemaWatch, code)) {
        store.openInspect(CINEMA_PROJECTS[visitor.cinemaIndex]?.id);
        return 'consume';
      }
    }
    const steps = MOVE_KEYS.some((m) => has(move[m], code));
    if (steps && seat?.context === 'carpet') return 'consume'; // nobody steps off in mid-air by accident
    if (has(move.interact, code) || has(k.standUp, code) || steps) {
      visitor.standUp();
      return 'consume';
    }
    return has(move.jump, code) ? 'consume' : 'pass';
  }

  if (has(k.crouch, code)) return visitor.toggleCrouch(), 'consume';
  if (has(k.avatar, code)) return visitor.toggleAvatar(), 'consume';
  if (has(move.interact, code) && !store.focusedId && sitOnGazedSeat()) return 'consume';
  return 'pass';
}
