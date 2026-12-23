import { CAREER, IDENTITY, PROJECTS_CONTENT, SKILLS } from '@/data/museumContent';
import { INTENTS } from '@/data/robot/intents';
import { ROBOT_NAME } from '@/data/robot/persona';
import ar from '@/data/robot/replies.ar';
import ary from '@/data/robot/replies.ary';
import en from '@/data/robot/replies.en';
import fr from '@/data/robot/replies.fr';
import { SERVICES } from '@/data/robot/services';
import { hasWord, normalize } from './language';

const REPLIES = { en, fr, ary, ar };
/** Words shared by project titles or employers that must not select one by themselves. */
const GENERIC = new Set(['travel', 'governance', 'center', 'club', 'remote', 'paris', 'oujda', 'ecole', 'morocco', 'networks']);

const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? '');
const nameWords = (s) => normalize(s).trim().split(' ').filter((w) => w.length > 3 && !GENERIC.has(w));
const list = (items) => items.join(', ');

const facts = () => {
  const [best] = PROJECTS_CONTENT;
  const current = CAREER[CAREER.length - 1];
  return {
    robot: ROBOT_NAME, owner: IDENTITY.name, title: IDENTITY.title, location: IDENTITY.location, summary: IDENTITY.summary,
    projects: list(PROJECTS_CONTENT.map((p) => p.title)),
    best: best.title, bestLine: best.subtitle,
    skills: SKILLS.map((s) => `${s.label} (${list(s.items.slice(0, 4))})`).join(' · '),
    current: `${current.role}, ${current.org}`,
    past: CAREER.slice(-4, -1).reverse().map((c) => c.org).join(', '),
    services: list(SERVICES.map((s) => s.title)),
  };
};

function findProject(text) {
  return PROJECTS_CONTENT.find((p) => [...nameWords(p.title), ...nameWords(p.id)].some((w) => hasWord(text, w)));
}

function techAnswer(text, words) {
  for (const pillar of SKILLS) {
    const tech = pillar.items.find((item) => hasWord(text, item));
    if (!tech) continue;
    const where = PROJECTS_CONTENT.filter((p) => p.techStack.some((t) => hasWord(normalize(t), tech)));
    const used = where.length ? fill(words.techUsed, { where: list(where.slice(0, 3).map((p) => p.title)) }) : '';
    return { text: fill(words.tech, { tech, pillar: pillar.label, used }).trim(), action: where.length ? { type: 'visit', target: where[0].id } : null };
  }
  return null;
}

const toAction = (code) => {
  if (!code) return null;
  const [type, target = ''] = code.split(':');
  return { type, target };
};

/**
 * Answers from the museum's own data, without a server: a named project or
 * employer first, then the best-scoring intent, then a technology, and an honest
 * "I don't know, write it down" when nothing matches. Returns { text, action }.
 */
export function answerOffline(question, language = 'en') {
  const words = REPLIES[language] || en;
  const text = normalize(question);

  const project = findProject(text);
  if (project) {
    const values = { project: project.title, year: project.year, line: project.subtitle, stack: list(project.techStack), highlights: list(project.highlights) };
    return { text: fill(words.project, values), action: { type: 'visit', target: project.id } };
  }
  const job = CAREER.find((c) => nameWords(c.org).some((w) => hasWord(text, w)));
  if (job) return { text: fill(words.job, { ...job, highlights: list(job.highlights) }), action: { type: 'visit', target: job.id } };

  const scored = INTENTS.map((intent) => ({ intent, score: intent.words.filter((w) => hasWord(text, w)).length }));
  const { intent, score } = scored.reduce((a, b) => (b.score > a.score ? b : a));
  const tech = techAnswer(text, words);
  if (tech && !['order', 'price', 'contact'].includes(score > 0 ? intent.id : '')) return tech;

  const service = SERVICES.find((s) => s.keywords.some((k) => hasWord(text, k)));
  if (service && (score === 0 || intent.id === 'order')) {
    return { text: fill(words.orderOne, { service: service.title, serviceLine: service.line }), action: { type: 'services', target: service.id } };
  }
  if (score === 0) return { text: words.unknown, action: { type: 'letter', target: '' } };
  const action = toAction(intent.action);
  if (service && action?.type === 'services') action.target = service.id;
  return { text: fill(words[intent.id], facts()), action };
}
