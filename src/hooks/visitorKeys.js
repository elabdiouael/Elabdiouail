import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { VISITOR_CONFIG } from '@/config/visitor.config';
import { CINEMA_PROJECTS, facedProjectIndex, getSeat, seatProjects } from '@/scene/interactions/seatRegistry';
import { useVisitorStore } from '@/store/useVisitorStore';

const has = (list, code) => Array.isArray(list) && list.includes(code);
const MOVE_KEYS = ['forward', 'backward', 'left', 'right'];

/** Sits on the seat under the gaze. Returns true when it did. */
export function sitOnGazedSeat() {
  const visitor = useVisitorStore.getState();
  const seat = getSeat(visitor.gazeSeatId);
  if (!seat || visitor.seatId) return false;
  visitor.sit(seat.id, seat.context === 'cinema' ? facedProjectIndex(seat) : 0);
  return true;
}

/**
 * Visitor keys while exploring: sit / stand (E, Space, WASD), crouch (C),
 * avatar (V), and cinema-seat controls (←/→ switch project, Enter watch).
 * Returns 'consume' to stop further handling, 'pass' otherwise.
 */
export function handleVisitorKey(code, store) {
  const visitor = useVisitorStore.getState();
  const k = VISITOR_CONFIG.keys;
  const move = INTERACTION_CONFIG.keys;

  if (visitor.seatId) {
    const seat = getSeat(visitor.seatId);
    if (seat?.context === 'cinema' && visitor.seatStage === 'seated') {
      if (has(k.cinemaPrev, code)) return visitor.cycleCinema(-1, seatProjects(seat)), 'consume';
      if (has(k.cinemaNext, code)) return visitor.cycleCinema(1, seatProjects(seat)), 'consume';
      if (has(k.cinemaWatch, code)) {
        store.openInspect(CINEMA_PROJECTS[visitor.cinemaIndex]?.id);
        return 'consume';
      }
    }
    if (has(move.interact, code) || has(k.standUp, code) || MOVE_KEYS.some((m) => has(move[m], code))) {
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
