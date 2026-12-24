'use client';

import { useEffect } from 'react';
import { ROBOT } from '@/config/robot.config';
import { getExhibitById } from '@/data/exhibitRegistry';
import { BUTTONS, DEEDS, ROOMS } from '@/data/robot/deeds';
import { getService, serviceText } from '@/data/robot/services';
import { shortName } from '@/lib/robot/destination';
import { perform } from '@/lib/robot/perform';
import { useRobotStore } from '@/store/useRobotStore';
import styles from './MessageAction.module.css';
import { RobotIcon } from './RobotIcon';
import tile from './tile.module.css';

/** Action of an answer → [icon, label, run], in the language of the conversation. */
function describe({ type, target }, language) {
  const { setView, pickService, takePaper, confirm } = useRobotStore.getState();
  const say = (labels, name = '') => (labels[language] ?? labels.en).replace('{name}', name);
  const run = () => perform({ type, target });
  if (type === 'letter') return ['letter', say(BUTTONS.letter), takePaper];
  if (type === 'link') return ['code', say(BUTTONS.github), run];
  if (type === 'room') return ['door', say(ROOMS[target]), run];
  if (type === 'services') {
    const service = getService(target);
    return ['site', service ? say(BUTTONS.order, serviceText(service, language).title) : say(BUTTONS.services), () => (service ? pickService(service.id) : setView('services'))];
  }
  if (type === 'do') {
    const deed = DEEDS[target];
    return [deed.icon, say(deed.label), () => { run(); if (deed.done) confirm(deed.done, { type, target }); }];
  }
  const exhibit = type === 'visit' && getExhibitById(target);
  return exhibit ? ['walk', say(BUTTONS.visit, shortName(exhibit)), run] : null;
}

/**
 * The one thing to do next that comes with an answer. `obey` = the visitor has asked to be
 * taken there: it fills up and presses itself, unless they ask something else first.
 */
export function MessageAction({ action, language, obey }) {
  useEffect(() => {
    if (!obey) return undefined;
    const timer = setTimeout(() => perform(action), ROBOT.guide.obeyMs);
    return () => clearTimeout(timer);
  }, [obey, action]);
  const described = describe(action, language);
  if (!described) return null;
  const [icon, label, run] = described;
  return (
    <button type="button" className={obey ? `${tile.emerald} ${styles.obeying}` : tile.emerald} style={obey ? { '--obey': `${ROBOT.guide.obeyMs}ms` } : undefined} dir="auto" onClick={run}>
      <RobotIcon name={icon} />
      {label}
    </button>
  );
}
