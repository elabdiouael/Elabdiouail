import { useVisitorStore } from '@/store/useVisitorStore';
import { getSeat } from './seatRegistry';

/** The seat the visitor is settled in ({ context, ... }), or null. Safe inside useFrame. */
export function seatContextNow() {
  const { seatId, seatStage } = useVisitorStore.getState();
  return seatStage === 'seated' ? getSeat(seatId) : null;
}
