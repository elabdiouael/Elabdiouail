import { CAREER, PROJECTS_CONTENT } from '@/data/museumContent';
import { PROJECT_STORIES } from '@/data/robot/knowledge';
import { ASPECTS } from '@/data/robot/phrases';
import { compile, score, strongest } from './match';
import { fill, list } from './text';

const PROJECTS = PROJECTS_CONTENT.map((project) => ({ project, story: PROJECT_STORIES[project.id], keywords: compile([project.title, ...(PROJECT_STORIES[project.id]?.names ?? [])]) }));
const ASPECT_WORDS = Object.entries(ASPECTS).map(([aspect, words]) => ({ aspect, keywords: compile(words) }));
/** Words in an employer's name that must not select it by themselves. */
const SHARED = /\b(remote|paris|oujda|école|morocco|networks|center|club|lazaret)\b/gi;
const JOBS = CAREER.map((job) => ({ job, keywords: compile(job.org.replace(SHARED, '').split(/[\s,/]+/).filter((w) => w.length > 2)) })).filter((j) => j.keywords.length);
/** What "tell me more" reveals, in order. */
const ORDER = ['story', 'highlights', 'stack', 'role'];

const named = (asked, entries) => {
  const { entry, points } = strongest(asked, entries);
  return points > 1.3 ? entry : null;
};

/** One side of a project: its story, or the stack, role or highlights from museumContent.js. */
export function tellProject(id, aspect, { language, phrases }) {
  const { project, story } = PROJECTS.find((p) => p.project.id === id);
  const values = { project: project.title, year: project.year, role: project.role, stack: list(project.techStack), highlights: list(project.highlights) };
  const text = aspect === 'story' && story ? story.say[language] : fill(phrases[aspect === 'story' ? 'highlights' : aspect], values);
  return { text, topic: `project:${id}:${aspect}`, action: { type: 'visit', target: id }, next: [`aspect:${aspect === 'stack' ? 'highlights' : 'stack'}`, ...(story?.next ?? []), 'projects'] };
}

/** The side of the project a question is about. */
const aspectOf = (asked) => named(asked, ASPECT_WORDS)?.aspect;

/** Question naming a project or an employer, or asking about the project under discussion. */
export function answerProject(asked, context) {
  const found = named(asked, PROJECTS);
  if (found) return tellProject(found.project.id, aspectOf(asked) ?? 'story', context);
  const employer = named(asked, JOBS)?.job;
  if (!employer) return null;
  const text = fill(context.phrases.job, { ...employer, highlights: list(employer.highlights) });
  return { text, topic: `job:${employer.id}`, action: { type: 'visit', target: employer.id }, next: ['career', 'skills', 'cv'] };
}

/** "What was it built with?" right after talking about a project. */
export function answerAspect(asked, topic, context) {
  const [kind, id] = topic?.split(':') ?? [];
  const aspect = kind === 'project' && aspectOf(asked);
  return aspect ? { ...tellProject(id, aspect, context), points: score(asked, compile(ASPECTS[aspect])) } : null;
}

/** "More": the next side of the project under discussion, or null once all are told. */
export function moreProject(topic, asked, context) {
  const [, id] = topic.split(':');
  const aspect = ORDER.find((a) => !asked.includes(`project:${id}:${a}`));
  return aspect ? tellProject(id, aspect, context) : null;
}
