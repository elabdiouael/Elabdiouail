'use client';

import { getExhibitById } from '@/data/exhibitRegistry';
import { getService } from '@/data/robot/services';
import { visitExhibit } from '@/lib/robot/visitExhibit';
import { useRobotStore } from '@/store/useRobotStore';
import styles from './ChatView.module.css';

/** The one thing to do next that comes with an answer. */
export function MessageAction({ action }) {
  const { setView, pickService, takePaper } = useRobotStore.getState();
  let label = null;
  let run = null;
  if (action.type === 'letter') [label, run] = ['Take the paper', takePaper];
  if (action.type === 'services') {
    const service = getService(action.target);
    [label, run] = service ? [`Order: ${service.title}`, () => pickService(service.id)] : ['Choose a website', () => setView('services')];
  }
  if (action.type === 'visit') {
    const exhibit = getExhibitById(action.target);
    if (exhibit) [label, run] = [`Take me to ${exhibit.title}`, () => visitExhibit(exhibit.id)];
  }
  if (!label) return null;
  return <button type="button" className={styles.action} onClick={run}>{label}</button>;
}
