/** Who the robot is and the lines it says on its own while following the visitor. */
export const ROBOT_NAME = 'Zelli';

export const GREETING = `Salam! I'm ${ROBOT_NAME}, the museum's guide. I'll walk with you. Ask me anything you like.`;

export const FIRST_MESSAGE =
  `Salam! I'm ${ROBOT_NAME}. Ask me about Ouael, his projects, this museum or a word you don't know. I can also show you around, take your website order, or carry a letter to him.`;

/** Under its name while it waits for a question. */
export const LANGUAGES_LINE = 'English, français, darija, العربية';

/** Said once, the first time the visitor enters each room. */
export const ROOM_LINES = {
  lounge: 'The courtyard lounge. Look at a chair and press E: I will pour you a mint tea.',
  wingA: 'The career wing. Every plaque on the long wall is a step of the journey.',
  wingB: 'The cinema foyer. Five projects here, and the big screen behind the curtain.',
  auditorium: 'Take a seat, then use the arrow keys to change the film.',
};

/** The same, where there is no keyboard. */
export const ROOM_LINES_TOUCH = {
  ...ROOM_LINES,
  lounge: 'The courtyard lounge. Look at a chair and tap the button: I will pour you a mint tea.',
  auditorium: 'Take a seat, then change the film with the arrows.',
};

/** Said while the first glass is poured in the lounge. */
export const TEA_LINE = 'Bismillah! A real atay is poured from high up, so that it foams.';

/** The floor medallion: one star turns gold for each stop of the visit. */
export const JOURNEY_LINES = {
  first: (left) => `Look at the mosaic in the entrance hall: one star just turned gold. ${left} to go.`,
  half: 'Half of the stars in the mosaic are gold now.',
  last: 'You have seen everything! Every star in the mosaic is gold. Go and walk on it.',
};

/** One-tap questions under an empty conversation, by browser language; the last one shows that darija works too. */
export const SUGGESTIONS = {
  en: ['Who is Ouael?', 'Show me the best project', 'I want a website', 'Kayn chi atay?'],
  fr: ['Qui est Ouael ?', 'Montre-moi le meilleur projet', 'Je veux un site web', 'Kayn chi atay?'],
  ar: ['من هو وائل؟', 'أرني أفضل مشروع', 'أريد موقعا', 'Kayn chi atay?'],
};

/** Room names sent along with a question, so "what is this?" makes sense. */
export const ROOM_NAMES = { atrium: 'Atrium', lounge: 'Courtyard lounge', wingA: 'Career wing', wingB: 'Cinema foyer', auditorium: 'Cinema auditorium' };
