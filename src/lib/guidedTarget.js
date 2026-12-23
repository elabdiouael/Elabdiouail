import { getExhibitById, PROJECTS, TOUR_STOPS } from '@/data/exhibitRegistry';

export const GUIDED_PHASES = new Set(['tour', 'inspect']);

const HERO = PROJECTS.find((p) => p.hero);
let inspectOrigin = null;

/** Room the visitor stood in when the inspect view opened (null during the tour). */
export function setInspectOrigin(zone) {
  inspectOrigin = zone;
}

/** Exhibit the camera glides to in the current guided phase (tour stop or inspected exhibit). */
export function guidedExhibit({ phase, tourIndex, inspectId }) {
  if (phase !== 'inspect') return TOUR_STOPS[tourIndex] || TOUR_STOPS[0];
  const exhibit = getExhibitById(inspectId);
  // Any film can play on the auditorium's screen: watch it there, not at its foyer station.
  return HERO && inspectOrigin === 'auditorium' && exhibit?.kind === 'project' ? HERO : exhibit;
}
