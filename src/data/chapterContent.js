/**
 * Words for the 2D chapters (hero, the four live project chapters, the three
 * doors and the FAQ). Project titles, stacks and highlights come from
 * museumContent.js through projects2d.js; this file only adds the story.
 * Everything marked "placeholder" is a first draft for Ouael to rewrite.
 */

export const HERO = {
  lines: ['I build systems', 'that hold the weight', 'and interfaces', 'that feel alive.'],
  lead: 'I’m Ouael El Abdi, a software and systems engineer in Oujda, Morocco. I design the data, shape the screen and teach the machine to see. Scroll to take off: every world is a project you can try with your own hands.',
  ctaWork: 'Fly to the projects',
  ctaMuseum: 'Walk the 3D museum',
  ctaWrite: 'Write to me',
};

/**
 * The live project chapters, in scroll order. `id` = section id in the config,
 * `project` = the project id in museumContent.js, `demo` = which live panel.
 */
export const PROJECT_CHAPTERS = [
  {
    id: 'kyntus',
    project: 'kyntus-nexus',
    demo: 'etl',
    hook: 'A hundred thousand rows before breakfast.',
    story: 'Every month, telecom field production arrived as a pile of Excel and CSV exports. KyntusOS swallows them, validates every row, reconciles them against contracts and produces the billing, all in one run.',
    panelTitle: 'Run the ETL',
    panelNote: 'Simulation of the real pipeline stages. Push the volume, dirty the data, press run.',
  },
  {
    id: 'kqualite',
    project: 'k-qualite',
    demo: 'quality',
    hook: 'Quality, turned into a number nobody can argue with.',
    story: 'Contracts promise service levels. K-Qualité measures them, applies the penalty and bonus rules automatically and shows management where the money goes. No more spreadsheet debates.',
    panelTitle: 'Score a contract',
    panelNote: 'Move the indicators: the score, the penalty or bonus and the planet react live.',
  },
  {
    id: 'diagblood',
    project: 'diagblood',
    demo: 'radar',
    hook: 'When a hospital needs blood, the radar finds it.',
    story: 'DiagBlood matches emergencies with compatible donors on a live PostGIS map and watches the cold chain: every RFID-tagged bag reports its temperature, and the system shouts before a bag is lost.',
    panelTitle: 'Find a donor',
    panelNote: 'Pick the patient’s blood type and a search radius. Compatibility follows the real ABO / Rh rules; donors are synthetic.',
  },
  {
    id: 'safevision',
    project: 'safevision',
    demo: 'vision',
    hook: 'A camera that knows when a helmet is missing.',
    story: 'SafeVision runs YOLOv8 on site cameras to check protective equipment in real time, then reads badges and plates with OCR to validate the data, all in a mobile app inspectors actually use.',
    panelTitle: 'Inspect a worker',
    panelNote: 'Take equipment off the worker and run the scan. Detections are simulated; the logic is the real one.',
  },
];

/** The three ways to work together (each prefills the contact form). Placeholder copy. */
export const DOORS = [
  {
    id: 'role',
    persona: 'architect',
    title: 'The Role',
    line: 'You need an engineer on the team.',
    points: ['Full-time engineering role', 'Backend, data and platform ownership', 'From schema to production'],
    cta: 'Open this door',
    subject: 'Engineering role',
  },
  {
    id: 'build',
    persona: 'artisan',
    title: 'The Build',
    line: 'You need a product shipped.',
    points: ['Freelance, scoped and on time', 'Web platforms, dashboards, 3D', 'Paris, Oujda or remote'],
    cta: 'Open this door',
    subject: 'Freelance build',
  },
  {
    id: 'workshop',
    persona: 'analyst',
    title: 'The Workshop',
    line: 'You need people to level up.',
    points: ['Training & talks', 'Python, ML pipelines, AI workflows', 'Students and internal teams'],
    cta: 'Open this door',
    subject: 'Workshop or talk',
  },
];

/** FAQ beside the contact form. Placeholder answers — review them. */
export const FAQ = [
  { q: 'Are you available right now?', a: 'I work full-time as an engineer and take a few selected freelance builds and workshops. Write to me with your timeline and I will tell you honestly.' },
  { q: 'Do you work remotely?', a: 'Yes. I am based in Oujda, Morocco, and have delivered projects for clients in Paris and remotely.' },
  { q: 'What stack do you prefer?', a: 'Spring Boot or FastAPI on PostgreSQL behind, Next.js in front, Docker and Jenkins to ship, and Three.js when the interface deserves it.' },
  { q: 'Can you take over an existing codebase?', a: 'Yes. I migrated a 70-table clinic system from Laravel Blade to React. I start by reading, then I change things.' },
  { q: 'How fast do you answer?', a: 'Usually within a day.' },
];

/** The switches a phone is offered at the door. */
export const BOARDING = {
  title: 'Your phone is the window',
  offers: {
    motion: { label: 'Full motion', line: 'Reduce Motion is on in this phone. Play the voyage anyway, on this site only.' },
    tilt: { label: 'Tilt and shake', line: 'Lean the phone to look around. Shake it to break a world.' },
    sound: { label: 'Sound', line: 'Every gate you walk through plucks a string.' },
    haptics: { label: 'Vibration', line: 'Feel each gate as you pass it.' },
  },
  asksFirst: 'When you open the door, your phone asks about motion access. Choose Allow.',
  open: 'Open the door',
  without: 'Enter without them',
  save: 'Use these',
  again: 'Phone effects',
  refused: 'Tilt is off: motion access was refused. Quit the browser and come back to be asked again.',
};

/** What the "Don't press" button says after each press. */
export const DONT_PRESS = ["Don't press", 'I said don’t', 'Stop that.', 'Seriously?', 'Okay, one more.', 'You win.'];
