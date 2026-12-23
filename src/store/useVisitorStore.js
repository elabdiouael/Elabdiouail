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
  /** Film on the cinema's hero screen; `cinemaChosen` stops the automatic programme. */
  cinemaIndex: 0,
  cinemaChosen: false,
  showAvatar: false,

  setGazeSeat: (id) => {
    if (get().gazeSeatId !== id) set({ gazeSeatId: id });
  },
  sit: (id) => {
    if (get().seatId || !id) return;
    set({ seatId: id, seatStage: 'sitting', stance: 'stand' });
  },
  finishSit: () => get().seatStage === 'sitting' && set({ seatStage: 'seated' }),
  standUp: () => {
    const { seatStage } = get();
    if (seatStage === 'seated' || seatStage === 'sitting') set({ seatStage: 'standing' });
  },
  finishStand: () => set({ seatId: null, seatStage: null, cinemaChosen: false }),
  toggleCrouch: () => {
    if (!get().seatId) set((s) => ({ stance: s.stance === 'crouch' ? 'stand' : 'crouch' }));
  },
  toggleAvatar: () => set((s) => ({ showAvatar: !s.showAvatar })),
  /** Puts a film on the hero screen (automatic programme, guided tour). */
  showFilm: (cinemaIndex) => {
    if (cinemaIndex >= 0 && get().cinemaIndex !== cinemaIndex) set({ cinemaIndex });
  },
  /** Visitor's own choice: steps through the programme of `count` films. */
  cycleCinema: (dir, count) => set((s) => ({ cinemaIndex: (s.cinemaIndex + dir + count) % count, cinemaChosen: true })),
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
