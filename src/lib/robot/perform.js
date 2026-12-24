import { IDENTITY } from '@/data/museumContent';
import { TOUR_STOPS } from '@/data/exhibitRegistry';
import { useGameStore } from '@/store/useGameStore';
import { useMapStore } from '@/store/useMapStore';
import { useMoodStore } from '@/store/useMoodStore';
import { usePhotoStore } from '@/store/usePhotoStore';
import { backToWalking, leadTo } from './lead';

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

/** To an exhibit: Zelli leads the way, or the guided tour glides on to it. */
function visit(id) {
  const { phaseBeforeRobot, startTour } = useGameStore.getState();
  const stop = TOUR_STOPS.findIndex((s) => s.id === id);
  if (phaseBeforeRobot === 'tour' && stop >= 0) startTour(stop);
  else leadTo([`visit:${id}`]);
}

/** Carries out the button under one of Zelli's answers: 'visit', 'room', 'do' or 'link'. */
export function perform({ type, target }) {
  if (type === 'visit') visit(target);
  if (type === 'room') leadTo([`room:${target}`]);
  if (type === 'link') window.open(IDENTITY.githubUrl, '_blank', 'noopener,noreferrer');
  if (type === 'do') DO[target]?.();
}
