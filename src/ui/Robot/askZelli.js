import { ROOM_NAMES } from '@/data/robot/persona';
import { visitorPose } from '@/lib/visitorPose';
import { zoneAt } from '@/scene/visibility/zoneGraph';
import { useRobotStore } from '@/store/useRobotStore';

/** Sends a question together with where the visitor stands. `options.wish` = they are saying where to go. */
export const askZelli = (text, options) => useRobotStore.getState().ask(text, {
  place: ROOM_NAMES[zoneAt(visitorPose.x, visitorPose.z)],
  touch: window.matchMedia('(pointer: coarse)').matches,
  ...options,
});
