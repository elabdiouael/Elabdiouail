import { ROBOT } from '@/config/robot.config';
import { publicUrl } from '@/config/site.config';

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
/** The museum notes in four languages load with the first question that needs them. */
const loadBrain = () => import('./brain');

/** Set once the server says it has no AI (no key, static hosting), so it is asked only once. */
let offline = false;

async function askServer(messages, { place, language }) {
  const { api } = ROBOT;
  const res = await fetch(publicUrl(api.ask), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, place, language }),
    signal: AbortSignal.timeout(api.timeoutMs),
  });
  if ([404, 405, 501].includes(res.status)) offline = true;
  if (!res.ok) return null;
  const { reply, action, questions } = await res.json();
  return reply ? { text: reply, action: action || null, questions: questions || [], topic: null, live: true } : null;
}

async function askNotes(question, messages, context) {
  const { think } = await loadBrain();
  const told = messages.map((m) => m.topic).filter(Boolean);
  return { ...think(question, { ...context, told, topic: told[told.length - 1] }), live: false };
}

/**
 * One answer: from the AI on the server when it is configured, otherwise from the
 * robot's own museum notes. Always resolves to { text, action, questions, topic, live }.
 * `messages` = [{ from: 'visitor' | 'robot', text, topic }], the last one is the question.
 */
export async function askRobot(messages, { language, place, touch }) {
  const question = messages[messages.length - 1].text;
  const pause = wait(ROBOT.talk.minThinkMs);
  const turns = messages.slice(-ROBOT.api.maxTurns).map(({ from, text }) => ({ from, text }));
  const answer = offline ? null : await askServer(turns, { place, language }).catch(() => null);
  const [reply] = await Promise.all([answer ?? askNotes(question, messages, { language, place, touch }), pause]);
  return reply;
}
