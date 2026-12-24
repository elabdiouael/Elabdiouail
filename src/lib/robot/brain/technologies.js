import { PROJECTS_CONTENT, SKILLS } from '@/data/museumContent';
import { TECH } from '@/data/robot/knowledge';
import { compile, strongest } from './match';
import { fill, list, toWords } from './text';

const same = (a, b) => ` ${toWords(a).join(' ')} `.includes(` ${toWords(b).join(' ')} `);

/** Every known technology with the pillar and the projects that use it. */
const ENTRIES = TECH.map(({ name, like = name, names, say }) => {
  const pillar = SKILLS.find((s) => s.items.some((item) => same(item, like)));
  const projects = PROJECTS_CONTENT.filter((p) => p.techStack.some((t) => same(t, like)));
  return { name, say, pillar, projects, keywords: compile(names) };
});
/** "Does he know…" rather than "what is…". */
const KNOWS = compile(['does he', 'can he', 'he know*', 'he use*', 'connait il', 'il connait', 'maitrise', 'utilise', 'sait il', 'kay3ref', 'y3ref', 'kaykhdem b', 'كيعرف', 'يعرف', 'يجيد', 'هل يستعمل']);

/** "Does he know Kubernetes?", about a tool that is in no note. */
const UNLISTED = compile(['does he know', 'does ouael know', 'does he use', 'connait il', 'il connait', 'il maitrise', 'kay3ref', 'y3ref', 'هل يعرف', 'كيعرف']);

export const findTech = (asked) => strongest(asked, ENTRIES);
export const asksUnlisted = (asked) => strongest(asked, [{ keywords: UNLISTED }]).points > 1.5;
export const techNamed = (name) => ENTRIES.find((t) => t.name === name);

/** What the technology is, and where Ouael used it. */
export function tellTech(tech, asked, { language, phrases }) {
  const { name, say, pillar, projects } = tech;
  const knows = strongest(asked, [{ keywords: KNOWS }]).points > 0;
  const where = projects.length ? fill(phrases.techWhere, { where: list(projects.slice(0, 3).map((p) => p.title)) }) : pillar && fill(phrases.techPillar, { pillar: pillar.label });
  const used = pillar || projects.length;
  const parts = knows ? [used ? fill(phrases.techYes, { tech: name }) : phrases.techElse, where] : [say[language], where];
  return {
    text: parts.filter(Boolean).join(' '),
    topic: `tech:${name}`,
    action: projects.length ? { type: 'visit', target: projects[0].id } : null,
    next: [...projects.slice(0, 2).map((p) => `project:${p.id}`), 'skills'],
  };
}
