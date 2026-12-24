import { create } from 'zustand';
import { ROBOT } from '@/config/robot.config';
import { LINES } from '@/data/robot/lines';
import { DEADLINES } from '@/data/robot/services';
import { askRobot } from '@/lib/robot/askRobot';
import { detectLanguage } from '@/lib/robot/language';
import { EMPTY_LETTER, sendLetter } from '@/lib/robot/letter';
import { isLeadWish } from '@/lib/robot/wish';
import { useLanguageStore } from './useLanguageStore';

let nextId = 1;
const line = (from, text, extra) => ({ id: nextId++, from, text, action: null, ...extra });
const chosen = () => useLanguageStore.getState().language;
const opening = () => [line('robot', LINES[chosen()].first, { questions: LINES[chosen()].suggestions })];
/** performance.now() at which it has finished saying a text. */
const talksUntil = (text) => performance.now() + Math.min(ROBOT.talk.maxMs, text.length * ROBOT.talk.perCharacterMs);
/** Places Zelli can walk the visitor to. */
const WALKS = new Set(['room', 'visit']);

/**
 * Conversation, order and letter of the robot companion.
 * view: 'welcome' | 'chat' | 'services' | 'letter' | 'sent'
 * delivery: null | 'sending' | 'delivered' | 'undelivered'
 */
export const useRobotStore = create((set, get) => ({
  view: 'chat',
  messages: opening(),
  thinking: false,
  /** Language of the conversation, once the visitor has written something. */
  language: null,
  /** The visitor has just come in through the door: it is about to welcome them, once per visit. */
  expecting: false,
  greeted: false,
  /** performance.now() until which its mouth moves / it waves. */
  talkUntil: 0,
  waveUntil: 0,
  service: null,
  letter: EMPTY_LETTER,
  delivery: null,
  bubble: null,

  setView: (view) => set({ view }),
  say: (text) => set({ bubble: { id: nextId++, text }, talkUntil: talksUntil(text) }),
  hush: () => set({ bubble: null }),
  wave: () => set({ waveUntil: performance.now() + ROBOT.bubble.waveSeconds * 1000 }),

  /** Returns true when it will come and welcome the visitor. */
  expect: () => {
    const expecting = !get().greeted;
    set({ expecting });
    return expecting;
  },
  /** Stands in front of the visitor and asks where they would like to go. */
  welcome: () => {
    get().wave();
    set({ expecting: false, greeted: true, bubble: null, view: 'welcome', talkUntil: talksUntil(LINES[chosen()].welcome.ask) });
  },

  /** `place` = room name, `touch` = the visitor has no keyboard, `wish` = they are saying where to go. */
  ask: async (raw, { place, touch, wish } = {}) => {
    const text = raw.trim().slice(0, ROBOT.api.maxQuestion);
    if (!text || get().thinking) return;
    const language = detectLanguage(text) || get().language || chosen();
    const messages = [...get().messages, line('visitor', text)];
    set({ messages, thinking: true, language, view: 'chat' });
    const { text: reply, ...answer } = await askRobot(messages, { language, place, touch });
    if (get().messages !== messages) return;
    const obey = WALKS.has(answer.action?.type) && Boolean(wish || isLeadWish(text));
    set((s) => ({ messages: [...s.messages, line('robot', reply, { ...answer, language, obey })], thinking: false, talkUntil: talksUntil(reply) }));
  },

  /** After a wish that leaves the dialog open: a word from the robot, with the same button again. */
  confirm: (done, action) => set((s) => ({ messages: [...s.messages, line('robot', done[s.language] ?? done.en, { action: action.target === 'lite' ? null : action, language: s.language })] })),
  startOver: () => set({ messages: opening(), thinking: false, language: null, view: 'chat' }),

  /** Order a website: the category goes on the sheet; its options start unticked. */
  pickService: (service) => set((s) => ({
    service,
    view: 'letter',
    delivery: null,
    letter: { ...s.letter, features: s.service === service ? s.letter.features : [], deadline: s.letter.deadline || DEADLINES[0] },
  })),
  /** A plain letter; the draft survives closing the dialog. */
  takePaper: () => set((s) => ({ view: 'letter', service: null, delivery: null, letter: { ...s.letter, features: [], deadline: '' } })),
  setLetter: (patch) => set((s) => ({ letter: { ...s.letter, ...patch } })),

  send: async () => {
    if (get().delivery === 'sending') return;
    set({ delivery: 'sending' });
    const delivery = await sendLetter({ ...get().letter, service: get().service });
    set((s) => ({ delivery, view: 'sent', letter: delivery === 'delivered' ? { ...EMPTY_LETTER, name: s.letter.name, email: s.letter.email } : s.letter }));
  },
}));

// The opening line follows the visitor's choice until the conversation has started.
useLanguageStore.subscribe(() => {
  if (useRobotStore.getState().messages.length === 1) useRobotStore.setState({ messages: opening() });
});

/** What the body acts out: the one word the 3D rig needs. */
export function robotMood(s, phase, now, photo) {
  if (photo) return 'happy';
  if (phase !== 'robot') return now < s.waveUntil ? 'wave' : 'follow';
  if (s.view === 'sent') return s.delivery === 'delivered' ? 'happy' : 'listen';
  if (s.delivery === 'sending') return 'throw';
  if (s.view === 'welcome') return now < s.waveUntil ? 'wave' : now < s.talkUntil ? 'talk' : 'listen';
  if (s.view !== 'chat') return 'listen';
  if (s.thinking) return 'think';
  if (s.messages[s.messages.length - 1].action?.type === 'letter') return 'offer';
  return now < s.talkUntil ? 'talk' : 'listen';
}
