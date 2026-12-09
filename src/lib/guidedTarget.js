import { getExhibitById, TOUR_STOPS } from '@/data/exhibitRegistry';

export const GUIDED_PHASES = new Set(['tour', 'inspect']);

/** Exhibit the camera glides to in the current guided phase (tour stop or inspected exhibit). */
export function guidedExhibit({ phase, tourIndex, inspectId }) {
  if (phase === 'inspect') return getExhibitById(inspectId);
  return TOUR_STOPS[tourIndex] || TOUR_STOPS[0];
}
