/** What the visitor can do with an exhibit, in the words of `prompts` (src/data/ui). */
export const exhibitPrompt = (exhibit, prompts) => (exhibit ? prompts[exhibit.kind] ?? prompts.other : '');
