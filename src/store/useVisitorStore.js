import { create } from 'zustand';

/**
 * Embodied visitor state (stance, seat, gaze target, avatar), kept apart from
 * the game-phase store. seatStage: 'sitting' → 'seated' → 'standing' → null.
 */
export const useVisitorStore = create((set, get) => ({
  stance: 'stand',
  seatId: null,
  seatStage: null,
  gazeSeatId: null,
  cinemaIndex: 0,
  showAvatar: false,

  setGazeSeat: (id) => {
    if (get().gazeSeatId !== id) set({ gazeSeatId: id });
  },
  sit: (id, cinemaIndex = 0) => {
    if (get().seatId || !id) return;
    set({ seatId: id, seatStage: 'sitting', stance: 'stand', cinemaIndex });
  },
  finishSit: () => get().seatStage === 'sitting' && set({ seatStage: 'seated' }),
  standUp: () => {
    const { seatStage } = get();
    if (seatStage === 'seated' || seatStage === 'sitting') set({ seatStage: 'standing' });
  },
  finishStand: () => set({ seatId: null, seatStage: null }),
  toggleCrouch: () => {
    if (!get().seatId) set((s) => ({ stance: s.stance === 'crouch' ? 'stand' : 'crouch' }));
  },
  toggleAvatar: () => set((s) => ({ showAvatar: !s.showAvatar })),
  /** Steps through the given project indices (left → right) from the current one. */
  cycleCinema: (dir, indices) => {
    if (!indices.length) return;
    const at = indices.indexOf(get().cinemaIndex);
    const next = at < 0 ? 0 : (((at + dir) % indices.length) + indices.length) % indices.length;
    set({ cinemaIndex: indices[next] });
  },
}));

/**
 * The visitor state machine, derived from the game phase and seat stage:
 * EXPLORING | TRANSITIONING | SEATED | INSPECTING | CINEMA_MODE.
 */
export function visitorState(phase, seatStage, seatContext) {
  if (phase === 'inspect') return 'INSPECTING';
  if (seatStage === 'sitting' || seatStage === 'standing') return 'TRANSITIONING';
  if (seatStage === 'seated') return seatContext === 'cinema' ? 'CINEMA_MODE' : 'SEATED';
  return 'EXPLORING';
}
