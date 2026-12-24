import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { useGameStore } from '@/store/useGameStore';

/** Leaves Zelli's dialog; a click is a user gesture, so walking resumes at once. */
export function closeDialog() {
  const { phaseBeforeRobot, closeRobot } = useGameStore.getState();
  closeRobot();
  if (phaseBeforeRobot === 'explore') requestGalleryPointerLock();
}
