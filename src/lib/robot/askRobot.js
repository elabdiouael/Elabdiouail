import { ROBOT } from '@/config/robot.config';
import { publicUrl } from '@/config/site.config';
import { answerOffline } from './offlineBrain';

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

/** Set once the server says it has no AI (no key, static hosting), so it is asked only once. */
let offline = false;

async function askServer(messages, place) {
  const { api } = ROBOT;
  const res = await fetch(publicUrl(api.ask), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, place }),
    signal: AbortSignal.timeout(api.timeoutMs),
  });
  if ([404, 405, 501].includes(res.status)) offline = true;
  if (!res.ok) return null;
  const { reply, action } = await res.json();
  return reply ? { text: reply, action: action || null, live: true } : null;
}

/**
 * One answer: from the AI on the server when it is configured, otherwise from the
 * robot's own museum notes. Always resolves to { text, action, live }.
 * `messages` = [{ from: 'visitor' | 'robot', text }], the last one is the question.
 */
export async function askRobot(messages, { language, place }) {
  const question = messages[messages.length - 1].text;
  const pause = wait(ROBOT.talk.minThinkMs);
  const answer = offline ? null : await askServer(messages.slice(-ROBOT.api.maxTurns), place).catch(() => null);
  await pause;
  return answer || { ...answerOffline(question, language), live: false };
}
