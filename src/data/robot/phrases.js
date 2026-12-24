/** Sentences Zelli completes with facts, and the words of its one-tap questions, per language. */
export const PHRASES = {
  en: {
    stack: '{project} is built with {stack}.',
    role: 'On {project} he was {role}, in {year}.',
    highlights: 'What to remember about {project}: {highlights}.',
    job: '{org}, {period}: {role}. {highlights}.',
    techYes: 'Yes, he works with {tech}.',
    techWhere: 'You can see it in {where}.',
    techPillar: 'It belongs to his {pillar} pillar.',
    techElse: 'Ouael does not list it among his tools here; ask him in a letter.',
    orderOne: '{service}: {serviceLine} Tick what you need on the sheet and I carry it to Ouael.',
    time: 'Your clock says {time}. In the museum it is always visiting hours.',
    date: 'Today is {date}.',
    sum: '{sum} = {result}. I counted on both hands.',
    okay: 'As you like. I float right here if you need me.',
    unknown: ["That is not in my museum notes, and I would rather not invent it. Write the question down and I'll take it to Ouael.", 'You found the edge of my notes. Ask it another way, or put it in a letter and Ouael will answer you himself.'],
    chipProject: 'Tell me about {project}', chipTech: 'What is {tech}?', chipStack: 'What is it built with?', chipHighlights: 'What stands out?',
  },
  fr: {
    stack: '{project} est construit avec {stack}.',
    role: 'Sur {project}, son rôle : {role}, en {year}.',
    highlights: 'À retenir de {project} : {highlights}.',
    job: '{org}, {period} : {role}. {highlights}.',
    techYes: 'Oui, il travaille avec {tech}.',
    techWhere: "On le voit à l'œuvre dans {where}.",
    techPillar: 'Ça fait partie de son pilier {pillar}.',
    techElse: "Ouael ne le cite pas parmi ses outils ici ; demandez-lui dans une lettre.",
    orderOne: '{service}, bon choix. Cochez ce dont vous avez besoin sur la feuille et je la porte à Ouael.',
    time: 'Votre horloge dit {time}. Au musée, c\'est toujours l\'heure de visite.',
    date: 'Nous sommes le {date}.',
    sum: "{sum} = {result}. J'ai compté sur mes deux mains.",
    okay: 'Comme vous voulez. Je flotte juste ici si besoin.',
    unknown: ["Ça, ce n'est pas dans mes notes du musée, et je préfère ne pas inventer. Écrivez la question, je l'apporte à Ouael.", 'Vous avez trouvé le bord de mes notes. Demandez autrement, ou écrivez une lettre et Ouael vous répondra lui-même.'],
    chipProject: 'Parle-moi de {project}', chipTech: "C'est quoi {tech} ?", chipStack: 'Avec quoi est-ce construit ?', chipHighlights: 'Que faut-il retenir ?',
  },
  ary: {
    stack: '{project} mkhdoum b {stack}.',
    role: 'F {project}, dewr dyalo: {role}, f {year}.',
    highlights: 'L mohim f {project}: {highlights}.',
    job: '{org}, {period}: {role}. {highlights}.',
    techYes: 'Ah, kaykhdem b {tech}.',
    techWhere: 'T9der tchoufo khddam f {where}.',
    techPillar: 'Dakhel f {pillar} dyalo.',
    techElse: 'Ouael ma katebhach f les outils dyalo hna; sowlo f chi bra.',
    orderOne: '{service}, khtiyar zwin. 3ellem 3la chno khassek f l wer9a w ana nwesselha l Ouael.',
    time: 'Sa3a dyalek katgoul {time}. F l mout7af dima we9t dyal ziyara.',
    date: 'Lyoum {date}.',
    sum: '{sum} = {result}. 7sebtha b yeddi b jouj.',
    okay: 'Kif bghiti. Ana hna kantir ila 7tajitini.',
    unknown: ['Hadi ma kaynach f l ma3loumat dyali, w ma bghitch nkhtare3 lik. Ktebha w ana nddiha l Ouael.', 'Wselti l lekher dyal l ma3loumat dyali. Goulha b tari9a khra, wla ktebha f bra w Ouael yjawbek b rasso.'],
    chipProject: '3awed liya 3la {project}', chipTech: 'Chno howa {tech}?', chipStack: 'Bach mkhdoum?', chipHighlights: 'Chno l mohim fih?',
  },
  ar: {
    stack: 'بني {project} بـ {stack}.',
    role: 'دوره في {project}: {role}، سنة {year}.',
    highlights: 'أبرز ما في {project}: {highlights}.',
    job: '{org}، {period}: {role}. {highlights}.',
    techYes: 'نعم، يعمل بـ {tech}.',
    techWhere: 'يمكنك رؤيته في {where}.',
    techPillar: 'وهو ضمن محور {pillar}.',
    techElse: 'لا يذكره وائل ضمن أدواته هنا، اسأله في رسالة.',
    orderOne: '{service}، اختيار جيد. حدد ما تحتاجه في الورقة وسأحملها إلى وائل.',
    time: 'ساعتك تقول {time}. وفي المتحف دائما وقت زيارة.',
    date: 'اليوم {date}.',
    sum: '{sum} = {result}. حسبتها على يدي الاثنتين.',
    okay: 'كما تشاء. أنا أحوم هنا إن احتجتني.',
    unknown: ['هذا ليس في ملاحظاتي، ولا أريد أن أخترع جوابا. اكتب سؤالك وسأحمله إلى وائل.', 'بلغت حافة ملاحظاتي. اسأل بطريقة أخرى، أو اكتب رسالة وسيجيبك وائل بنفسه.'],
    chipProject: 'حدثني عن {project}', chipTech: 'ما هو {tech}؟', chipStack: 'بماذا بني؟', chipHighlights: 'ما أبرز ما فيه؟',
  },
};

/** Words that steer a conversation instead of opening a subject. */
export const TURNS = {
  more: ['more', 'tell me more', 'go on', 'continue', 'and then', 'details', 'explain more', 'encore', 'en savoir plus', 'plus de details', 'dis m en plus', 'continue', 'zid', 'zidni', 'zidini', 'kemmel', 'kter', 'w mn b3d', 'tafasil', 'المزيد', 'اكثر', 'اكمل', 'زيد', 'تفاصيل'],
  yes: ['yes', 'yeah', 'yep', 'ok', 'okay', 'sure', 'please', 'go', 'oui', 'd accord', 'vas y', 'ah', 'iyeh', 'wakha', 'yallah', 'iwa', 'safi', 'نعم', 'اجل', 'حسنا', 'واخا'],
  no: ['no', 'nope', 'no thanks', 'non', 'non merci', 'la', 'lla', 'la chokran', 'machi daba', 'لا', 'لا شكرا'],
  here: ['what is this', 'what s this', 'what is that', 'where am i', 'this room', 'what am i looking at', 'c est quoi ca', 'c est quoi ici', 'ou suis je', 'cette salle', 'chno hada', 'chno hadchi', 'chnou hada', 'fin ana', 'had l blassa', 'ما هذا', 'اين انا', 'هذه القاعه'],
};

/** Questions about the project being discussed. */
export const ASPECTS = {
  stack: ['built with', 'made with', 'technolog*', 'tech', 'stack', 'which language', 'tools', 'construit avec', 'fait avec', 'quelles technologies', 'langage', 'bach mkhdoum', 'bach msayeb', 'b ach', 'bach', 'les outils', 'بماذا', 'تقنيات'],
  role: ['his role', 'what did he do', 'alone', 'when', 'which year', 'who made', 'son role', 'quel role', 'seul', 'quand', 'annee', 'dewr dyalo', 'chno dar', 'bou7do', 'imta', 'fo9ach', 'دوره', 'متى', 'متي', 'وحده'],
  highlights: ['stand* out', 'result*', 'feature*', 'important', 'hard*', 'difficult*', 'retenir', 'resultat*', 'fonctionnalite*', 'difficile', 'l mohim', 'natija', 'chno fih', 's3ib', 'ابرز', 'نتائج', 'مميزات'],
};

/** Subject that explains each room. */
export const ROOM_SUBJECTS = { Atrium: 'mosaic', 'Courtyard lounge': 'lounge', 'Career wing': 'careerRoom', 'Cinema foyer': 'cinemaRoom', 'Cinema auditorium': 'cinemaRoom' };

/** Where the conversation can always go next. */
export const DEFAULT_NEXT = ['best', 'order', 'tour', 'owner', 'joke'];
