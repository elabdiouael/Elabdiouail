/** Short verb shown in the "[E] …" proximity prompt per exhibit kind. */
const VERBS = {
  project: 'Watch Project',
  timeline: 'Read Milestone',
  cvHeader: 'Open CV',
  skills: 'View Skills',
  about: 'Meet the Engineer',
  terminal: 'Open Visitor Terminal',
};

export const exhibitPrompt = (exhibit) => (exhibit ? VERBS[exhibit.kind] || 'Inspect' : '');
