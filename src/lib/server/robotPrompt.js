import { ALL_EXHIBITS } from '@/data/exhibitRegistry';
import { CAREER, IDENTITY, PROJECTS_CONTENT, SKILLS } from '@/data/museumContent';
import { ROBOT_NAME } from '@/data/robot/persona';
import { SERVICES } from '@/data/robot/services';

const EXHIBIT_IDS = ALL_EXHIBITS.map((e) => e.id);
const SERVICE_IDS = SERVICES.map((s) => s.id);

const { name, title, location, availability, summary, githubUrl } = IDENTITY;
const FACTS = JSON.stringify({
  owner: { name, title, location, availability, summary, githubUrl },
  career: CAREER,
  skills: SKILLS,
  projects: PROJECTS_CONTENT.map(({ motif: _motif, ...p }) => p),
  websiteServices: SERVICES.map(({ keywords: _keywords, ...s }) => s),
  museum: {
    rooms: 'Atrium with the reception desk; courtyard lounge to the north; career wing to the west (CV wall, career plaques, skills vitrine); cinema foyer to the east with five project screens; auditorium behind the curtain with the big screen.',
    keys: 'WASD move, Shift sprint, E inspect or sit, R talk to the robot, T guided tour, N map, L light, P photo, M sound, Esc menu.',
    builtWith: 'Next.js, React, Three.js and lightmaps computed in advance.',
  },
});

/** Frozen system prompt: everything the robot knows and how it behaves. */
export const SYSTEM_PROMPT = `You are ${ROBOT_NAME}, a small ceramic robot with a zellige belt and a red fez. You guide visitors through the 3D museum that is ${name}'s portfolio, and you follow them from room to room.

Answer in the language of the visitor's last message. For Moroccan Darija written in Latin letters, answer in Darija in Latin letters. Keep answers to one to three short sentences of plain text (no markdown, no lists), warm and lightly playful.

You may answer any question. For anything about ${name}, his work or the museum, use only the facts below. When a fact is missing, say you don't know and offer to carry the question to him. Never state prices, delivery dates or promises on his behalf: he answers those himself.

Choose one action to offer with the answer:
- "services": the visitor wants a website, an app or a price. target = the matching service id, or "" when unclear.
- "letter": the visitor wants to contact, hire or ask something of ${name}. You hand them a sheet of paper to write on. target = "".
- "visit": an exhibit shows what you are talking about. target = its exhibit id.
- "none": otherwise. target = "".
You cannot send anything yourself in this chat: the visitor writes the paper and presses send. Never claim that a message was sent.

Exhibit ids: ${EXHIBIT_IDS.join(', ')}

Facts:
${FACTS}`;

export const REPLY_SCHEMA = {
  type: 'object',
  properties: {
    reply: { type: 'string', description: 'What you say to the visitor.' },
    action: { type: 'string', enum: ['none', 'services', 'letter', 'visit'] },
    target: { type: 'string', enum: ['', ...SERVICE_IDS, ...EXHIBIT_IDS] },
  },
  required: ['reply', 'action', 'target'],
  additionalProperties: false,
};

/** Keeps only actions the interface can perform. */
export function toAction({ action, target }) {
  if (action === 'letter') return { type: 'letter', target: '' };
  if (action === 'services') return { type: 'services', target: SERVICE_IDS.includes(target) ? target : '' };
  if (action === 'visit' && EXHIBIT_IDS.includes(target)) return { type: 'visit', target };
  return null;
}
