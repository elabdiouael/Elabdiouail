import { useCursorStore } from '@/store/useCursorStore';
import { releaseGalleryPointerLock, requestGalleryPointerLock } from './pointerLock';

/** Frees the mouse to click on things, or gives it back to looking around (a key press or click: the browser asks for one). */
export function toggleFreeCursor() {
  const { free, setFree } = useCursorStore.getState();
  setFree(!free); // first: the lock that ends must not open the pause menu
  if (free) requestGalleryPointerLock();
  else releaseGalleryPointerLock();
}
