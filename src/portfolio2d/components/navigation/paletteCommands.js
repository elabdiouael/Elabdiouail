import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import { MOOD_CONFIG } from '@/config/mood.config';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { PROFILE, TIMELINE } from '@/data/cv';
import { PROJECTS, SKILLS_EXHIBIT, CV_HEADER_EXHIBIT } from '@/data/exhibitRegistry';
import { WORK } from '@/data/projects2d';
import { useGameStore } from '@/store/useGameStore';
import { useMoodStore } from '@/store/useMoodStore';
import { setStageChaos } from '@/portfolio2d/components/background/InteractiveBackground/stageState';

const jump = (id) => scrollToTarget(`#${id}`);

/** Every command the ⌘K palette can run, grouped; built from the shared data. */
export function buildCommands({ openCase, goTo3D, notify, hasWebGL }) {
  const cmds = [
    ...PORTFOLIO2D_CONFIG.sections.map((s) => ({ group: 'Jump to', label: s.label, run: () => jump(s.id) })),
    ...WORK.map((p) => ({ group: 'Open case study', label: p.title, hint: p.techStack.join(' · '), run: () => openCase(p.id) })),
    ...MOOD_CONFIG.order.map((m) => ({ group: '3D museum atmosphere', label: MOOD_CONFIG.moods[m].label, run: () => useMoodStore.getState().setMood(m) })),
    {
      group: 'Actions', label: 'Copy email address', hint: PROFILE.email,
      run: () => navigator.clipboard?.writeText(PROFILE.email).then(() => notify('Email copied to clipboard')),
    },
    { group: 'Actions', label: 'Download CV (PDF)', hint: 'CV studio', run: () => jump('contact') },
    { group: 'Actions', label: 'Toggle ambient sound', hint: 'M', run: () => useGameStore.getState().toggleSound() },
    { group: 'Actions', label: "Press the button you shouldn't", hint: 'Explodes the shards', run: () => { setStageChaos(1); setTimeout(() => setStageChaos(0), 1700); } },
  ];
  if (hasWebGL) {
    const visits = [CV_HEADER_EXHIBIT, SKILLS_EXHIBIT, ...PROJECTS].map((e) => ({ group: 'Teleport into the 3D museum', label: e.title, run: () => goTo3D(e.id) }));
    const plaques = TIMELINE.map((t) => ({ group: 'Teleport into the 3D museum', label: `${t.org} plaque`, hint: t.period, run: () => goTo3D(t.id) }));
    cmds.push({ group: 'Teleport into the 3D museum', label: 'Museum entrance', run: () => goTo3D(null) }, ...visits, ...plaques);
  }
  return cmds;
}

/** Subsequence fuzzy score (higher = better), or -1 when it doesn't match. */
export function fuzzyScore(query, text) {
  if (!query) return 0;
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (t.includes(q)) return 100 - t.indexOf(q);
  let ti = 0;
  let score = 0;
  for (const ch of q) {
    const found = t.indexOf(ch, ti);
    if (found < 0) return -1;
    score += found === ti ? 2 : 1;
    ti = found + 1;
  }
  return score;
}
