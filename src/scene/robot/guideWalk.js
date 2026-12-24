import { ROBOT } from '@/config/robot.config';
import { guidePose } from '@/lib/robot/guidePose';
import { planWalk, pointAt, progressOn } from '@/lib/robot/planWalk';
import { clearFlight, isFree } from '@/lib/robot/robotNav';
import { sayGuideLine, sayStop } from '@/lib/robot/say';
import { useGameStore } from '@/store/useGameStore';
import { currentStop, nextStop, useGuideStore } from '@/store/useGuideStore';
import { useJourneyStore } from '@/store/useJourneyStore';

const G = ROBOT.guide;
/** Meters down the walk that count as having moved on. */
const PROGRESS = 0.25;
/** It lands at the stop once its lead comes this close to the end. */
const LANDING = 0.6;
/** Farther than this from the stop, the visitor has gone on by themselves. */
const LEFT_THE_STOP = 3.6;

export const createGuideWalk = () => ({ run: 0, way: null, stand: null, lead: 0, still: 0, mark: 0, nudges: 0, astray: 0, glance: 0, held: false });

/** Its place beside what it shows: near the exhibit, out of the visitor's line of sight. */
function standAt({ x, z, look }) {
  const d = Math.max(1e-3, Math.hypot(look.x - x, look.z - z));
  const [ux, uz] = [(look.x - x) / d, (look.z - z) / d];
  const { shares, angle, side: [near, far] } = G.stand;
  const spots = shares.flatMap((share) => {
    const ahead = d * share;
    const side = Math.min(far, Math.max(near, ahead * Math.tan(angle)));
    return [-side, side].map((s) => ({ x: x + ux * ahead - uz * s, z: z + uz * ahead + ux * s }));
  });
  return spots.find((s) => isFree(s.x, s.z) && clearFlight(x, z, s.x, s.z)) ?? { x, z };
}

function depart(w, visitor, stop, run) {
  const way = planWalk(visitor, stop);
  Object.assign(w, { run, way, stand: standAt(stop), lead: 0, still: 0, mark: 0, astray: 0, nudges: 0, glance: G.glanceSeconds });
  Object.assign(guidePose, { way, run: guidePose.run + 1, s: 0, left: way?.length ?? 0 });
  useGuideStore.getState().setWay(way?.points ?? null);
}

/** The farthest point of the walk, up to its lead, that the robot can fly straight to. */
function aim(w, robot, s) {
  if (w.lead >= w.way.length - LANDING && clearFlight(robot.x, robot.z, w.stand.x, w.stand.z)) return w.stand;
  for (let d = w.lead; d > s; d -= 0.3) {
    const p = pointAt(w.way, d);
    if (clearFlight(robot.x, robot.z, p.x, p.z)) return p;
  }
  return pointAt(w.way, s);
}

/** Calls a visitor who stays behind. */
function callVisitor(w, s, dt, held) {
  if (s > w.mark + PROGRESS || held !== w.held) Object.assign(w, { mark: s, still: 0, nudges: 0, held });
  w.still += dt;
  if (held && w.still > G.hand.stuckSeconds) useGuideStore.getState().setHand(false);
  if (w.still < G.nudgeAfter + w.nudges * G.nudgeEvery) return;
  w.nudges += 1;
  sayGuideLine('wait');
}

function pullAlong(w, s, left) {
  const { aim: reach, speed, slowFrom } = G.hand;
  const p = pointAt(w.way, s + reach);
  guidePose.pull = { x: p.x, z: p.z, speed: speed * Math.min(1, 0.25 + left / slowFrom) };
  guidePose.look = pointAt(w.way, s + reach * 2);
}

/** Standing in front of the stop: it shows it, until the visitor asks for the next one or walks off. */
function showStop(w, visitor, stop, guide, dt) {
  guidePose.way = null;
  w.glance -= dt;
  if (guide.hand || w.glance > 0) guidePose.look = stop.look;
  if (Math.hypot(visitor.x - stop.x, visitor.z - stop.z) < LEFT_THE_STOP) return { ...w.stand, mood: 'show', look: stop.look };
  if (!nextStop(guide)) guide.end();
  return null;
}

/**
 * One frame of leading. `visitor` and `robot` = { x, z }. Returns where the robot should be,
 * { x, z, mood, look }, or null while it is free to follow.
 */
export function updateGuideWalk(w, visitor, robot, dt) {
  const guide = useGuideStore.getState();
  const { phase } = useGameStore.getState();
  const stop = currentStop(guide);
  guidePose.pull = guidePose.look = null;
  if (stop && (phase === 'tour' || phase === 'start')) guide.end();
  if (!stop || phase === 'robot' || phase === 'tour' || phase === 'start') {
    guidePose.way = null;
    if (phase === 'robot') w.run = 0; // it came back to talk: the walk starts again from here
    return null;
  }
  if (guide.stage === 'there') return showStop(w, visitor, stop, guide, dt);
  if (w.run !== guide.run) depart(w, visitor, stop, guide.run);
  if (!w.way) return null;

  const { s, off } = progressOn(w.way, visitor);
  const left = w.way.length - s;
  Object.assign(guidePose, { way: w.way, s, left });
  if (phase === 'explore') {
    if (left < (guide.hand ? PROGRESS : G.arrive) && off < G.stray) {
      guide.arrive();
      if (stop.type === 'visit') useJourneyStore.getState().markSeen(stop.target);
      sayStop(stop);
      w.glance = G.glanceSeconds;
      return showStop(w, visitor, stop, useGuideStore.getState(), dt);
    }
    w.astray = off > G.stray ? w.astray + dt : 0;
    if (w.astray > G.strayFor) {
      depart(w, visitor, stop, guide.run);
      sayGuideLine('back');
    }
    callVisitor(w, s, dt, guide.hand);
    w.glance -= dt;
    if (guide.hand) pullAlong(w, s, left);
    else if (w.glance > 0) guidePose.look = { x: robot.x, z: robot.z };
  }

  // Never backwards, and never out of sight.
  const wanted = Math.min(w.way.length, s + G.ahead);
  w.lead = Math.max(w.lead, Math.min(wanted, w.lead + (G.speed + Math.max(0, wanted - w.lead - G.ahead)) * dt), Math.min(s, w.way.length));
  const place = aim(w, robot, s);
  const waiting = w.still > 1 && !guide.hand && Math.hypot(robot.x - place.x, robot.z - place.z) < 0.5;
  return { ...place, mood: waiting ? 'beckon' : 'follow', look: null };
}
