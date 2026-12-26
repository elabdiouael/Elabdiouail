/**
 * Minimal stroke icons for diegetic prompts (inline SVG, no icon dependency).
 * name: 'inspect' | 'sit' | 'watch' | 'stand' | 'talk' | 'fly'
 */
const PATHS = {
  inspect: ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'],
  sit: ['M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3', 'M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4H3Z', 'M6 17v2', 'M18 17v2'],
  watch: ['M4 5h16v11H4Z', 'M10 8.5v5l4.5-2.5Z', 'M8 20h8'],
  talk: ['M4 5h16v11h-9l-5 4v-4H4Z', 'M9 10.5h.01', 'M15 10.5h.01'],
  fly: ['M2 15c3-4 6 2 10 0s7-4 10-1l-2 4c-3-2-6 1-9 2s-6-2-8-1Z', 'M12 10V4', 'M9 6.5 12 4l3 2.5'],
  stand: ['M12 19V6', 'M6 11l6-6 6 6'],
};

export function PromptIcon({ name, className }) {
  const paths = PATHS[name] || PATHS.inspect;
  return (
    <svg className={className} viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
