import { create } from 'zustand';
import { ROBOT } from '@/config/robot.config';
import { FIRST_MESSAGE, SUGGESTIONS } from '@/data/robot/persona';
import { DEADLINES } from '@/data/robot/services';
import { askRobot } from '@/lib/robot/askRobot';
import { browserLanguage, detectLanguage } from '@/lib/robot/language';
import { EMPTY_LETTER, sendLetter } from '@/lib/robot/letter';

let nextId = 1;
const line = (from, text, extra) => ({ id: nextId++, from, text, action: null, ...extra });
const opening = () => [line('robot', FIRST_MESSAGE, { questions: SUGGESTIONS[browserLanguage()] })];

/**
 * Conversation, order and letter of the robot companion.
 * view: 'chat' | 'services' | 'letter' | 'sent'
 * delivery: null | 'sending' | 'delivered' | 'undelivered'
 */
export const useRobotStore = create((set, get) => ({
  view: 'chat',
  messages: opening(),
  thinking: false,
  language: null,
  /** performance.now() until which its mouth moves / it waves. */
  talkUntil: 0,
  waveUntil: 0,
  service: null,
  letter: EMPTY_LETTER,
  delivery: null,
  bubble: null,

  setView: (view) => set({ view }),
  say: (text) => set({ bubble: { id: nextId++, text } }),
  hush: () => set({ bubble: null }),
  wave: () => set({ waveUntil: performance.now() + ROBOT.bubble.waveSeconds * 1000 }),

  /** `place` = room name, `touch` = the visitor has no keyboard. */
  ask: async (raw, { place, touch } = {}) => {
    const text = raw.trim().slice(0, ROBOT.api.maxQuestion);
    if (!text || get().thinking) return;
    const language = detectLanguage(text) || get().language || browserLanguage();
    const messages = [...get().messages, line('visitor', text)];
    set({ messages, thinking: true, language, view: 'chat' });
    const { text: reply, ...answer } = await askRobot(messages, { language, place, touch });
    if (get().messages !== messages) return;
    const { perCharacterMs, maxMs } = ROBOT.talk;
    set((s) => ({
      messages: [...s.messages, line('robot', reply, { ...answer, language })],
      thinking: false,
      talkUntil: performance.now() + Math.min(maxMs, reply.length * perCharacterMs),
    }));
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

/** What the body acts out: the one word the 3D rig needs. */
export function robotMood(s, phase, now, photo) {
  if (photo) return 'happy';
  if (phase !== 'robot') return now < s.waveUntil ? 'wave' : 'follow';
  if (s.view === 'sent') return s.delivery === 'delivered' ? 'happy' : 'listen';
  if (s.delivery === 'sending') return 'throw';
  if (s.view !== 'chat') return 'listen';
  if (s.thinking) return 'think';
  if (s.messages[s.messages.length - 1].action?.type === 'letter') return 'offer';
  return now < s.talkUntil ? 'talk' : 'listen';
}
