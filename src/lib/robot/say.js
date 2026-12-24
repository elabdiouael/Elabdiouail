import { GUIDE_LINES } from '@/data/robot/guide';
import { HERE_LINE, STOP_LINES } from '@/data/robot/stops';
import { fillIn } from '@/data/ui';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useRobotStore } from '@/store/useRobotStore';
import { destinationName } from './destination';

/** Lines said so far of each kind, so that they come in turn. */
const turns = {};

/** Says one of its guide lines (`kind` = key of GUIDE_LINES) about a stop. */
export function sayGuideLine(kind, stop) {
  const { language } = useLanguageStore.getState();
  const lines = [GUIDE_LINES[language][kind]].flat();
  turns[kind] = (turns[kind] ?? -1) + 1;
  useRobotStore.getState().say(fillIn(lines[turns[kind] % lines.length], { name: stop ? destinationName(stop, language) : '' }));
}

/** Says what there is to see where the visitor has just been brought. */
export function sayStop(stop) {
  const { language } = useLanguageStore.getState();
  const line = STOP_LINES[stop.target]?.[language] ?? fillIn(HERE_LINE[language], { name: destinationName(stop, language) });
  useRobotStore.getState().say(line);
}
