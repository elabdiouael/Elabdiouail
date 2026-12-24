'use client';

import { getExhibitById } from '@/data/exhibitRegistry';
import { BUTTONS, DEEDS, ROOMS } from '@/data/robot/deeds';
import { getService } from '@/data/robot/services';
import { perform } from '@/lib/robot/perform';
import { useRobotStore } from '@/store/useRobotStore';
import { RobotIcon } from './RobotIcon';
import tile from './tile.module.css';

/** "KyntusOS / Nexus" → "KyntusOS"; a career plaque goes by its employer. */
const shortName = (exhibit) => (exhibit.kind === 'timeline' ? exhibit.org : exhibit.title).split(/ [/(]/)[0];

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
    return ['site', service ? say(BUTTONS.order, service.title) : say(BUTTONS.services), () => (service ? pickService(service.id) : setView('services'))];
  }
  if (type === 'do') {
    const deed = DEEDS[target];
    return [deed.icon, say(deed.label), () => { run(); if (deed.done) confirm(deed.done, { type, target }); }];
  }
  const exhibit = type === 'visit' && getExhibitById(target);
  return exhibit ? ['eye', say(BUTTONS.visit, shortName(exhibit)), run] : null;
}

/** The one thing to do next that comes with an answer. */
export function MessageAction({ action, language }) {
  const described = describe(action, language);
  if (!described) return null;
  const [icon, label, run] = described;
  return (
    <button type="button" className={tile.emerald} dir="auto" onClick={run}>
      <RobotIcon name={icon} />
      {label}
    </button>
  );
}
