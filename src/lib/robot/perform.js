import { IDENTITY } from '@/data/museumContent';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { requestTeleport } from '@/lib/teleport';
import { useGameStore } from '@/store/useGameStore';
import { useMapStore } from '@/store/useMapStore';
import { useMoodStore } from '@/store/useMoodStore';
import { usePhotoStore } from '@/store/usePhotoStore';
import { useVisitorStore } from '@/store/useVisitorStore';
import { visitExhibit } from './visitExhibit';

/** Closes the dialog; the button press is a user gesture, so walking resumes at once. */
function backToWalking() {
  useVisitorStore.setState({ seatId: null, seatStage: null });
  useGameStore.getState().enterExplore();
  requestGalleryPointerLock();
}

const DO = {
  cv: () => {
    useGameStore.getState().closeRobot();
    useGameStore.getState().openInspect('cv-header');
  },
  tour: () => useGameStore.getState().startTour(0),
  map: () => {
    useGameStore.getState().enterExplore();
    useMapStore.getState().openMap();
    useGameStore.getState().pause();
  },
  mood: () => useMoodStore.getState().cycleMood(),
  sound: () => useGameStore.getState().toggleSound(),
  photo: () => {
    backToWalking();
    if (!usePhotoStore.getState().active) usePhotoStore.getState().toggle();
  },
  lite: () => useGameStore.getState().setQuality('lite'),
  classic: () => useGameStore.getState().openClassicView(),
};

/** Carries out the button under one of Zelli's answers: 'visit', 'room', 'do' or 'link'. */
export function perform({ type, target }) {
  if (type === 'visit') visitExhibit(target);
  if (type === 'link') window.open(IDENTITY.githubUrl, '_blank', 'noopener,noreferrer');
  if (type === 'do') DO[target]?.();
  if (type === 'room') {
    requestTeleport(target);
    backToWalking();
  }
}
