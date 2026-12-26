/** The world outside the museum: enough for a guide to hold a conversation. Same shape as ouael.js. */
export const WORLD = [
  {
    id: 'morocco', next: ['oujda', 'food', 'craft'],
    words: ['morocco', 'moroccan', 'maroc', 'marocain*', 'lmaghrib', 'l maghrib', 'maghrib', 'casablanca', 'marrakech', 'rabat', 'fes', 'fez city', 'المغرب', 'مغربي'],
    say: {
      en: 'Morocco: two seas, one desert, four imperial cities (Fez, Marrakech, Meknes, Rabat) and an opinion about tea in every house. My belt and my fez both come from there.',
      fr: "Le Maroc : deux mers, un désert, quatre villes impériales (Fès, Marrakech, Meknès, Rabat) et un avis sur le thé dans chaque maison. Ma ceinture et mon tarbouche viennent de là.",
      ary: 'L maghrib: jouj b7ora, sa7ra, 4 dyal lmodon imperiales (Fes, Marrakech, Meknes, Rabat), w kol dar 3ndha ra2y f atay. L 7zam w tarbouch dyali mn temma.',
      ar: 'المغرب: بحران وصحراء وأربع مدن سلطانية (فاس ومراكش ومكناس والرباط)، ولكل بيت رأيه في الشاي. حزامي وطربوشي من هناك.',
    },
  },
  {
    id: 'oujda', next: ['location', 'morocco', 'food'],
    words: ['oujda', 'wejda', 'oujdi', 'oriental region', 'saidia', 'وجده'],
    ask: { en: 'What is Oujda like?', fr: 'C\'est comment, Oujda ?', ary: 'Kif dayra Oujda?', ar: 'كيف هي وجدة؟' },
    say: {
      en: 'Oujda sits in the far east of Morocco, next to the Algerian border. It is a city of raï and gharnati music, and the beach of Saïdia is about an hour away. Ouael lives and codes there.',
      fr: "Oujda est tout à l'est du Maroc, près de la frontière algérienne. Une ville de raï et de musique gharnatie, à une heure environ de la plage de Saïdia. Ouael y vit et y code.",
      ary: 'Oujda f cherq dyal l maghrib, 7da l 7doud m3a l Jaza2ir. Mdinat raï w l gharnati, w b7er dyal Saïdia b3id chi sa3a. Ouael saken w kaycodi temma.',
      ar: 'وجدة في أقصى شرق المغرب قرب الحدود الجزائرية. مدينة الراي والطرب الغرناطي، وشاطئ السعيدية على بعد ساعة تقريبا. هناك يعيش وائل ويبرمج.',
    },
  },
  {
    id: 'craft', next: ['strata', 'tarbouch'],
    words: ['how is zellige made', 'craft*', 'artisan*', 'comment on fait le zellige', 'artisanat', 'kifach kaysaybo zellij', 'sna3a', 'm3ellem', 'صناعه الزليج', 'حرف*', 'صانع'],
    say: {
      en: 'Real zellige is clay, fired and glazed, then chipped by hand into small shapes with a heavy hammer. The craftsman lays the pieces face down, so he sees the pattern only when the panel is lifted.',
      fr: "Le vrai zellige est de l'argile cuite et émaillée, taillée à la main en petites formes avec un lourd marteau. L'artisan pose les pièces à l'envers : il ne voit le motif qu'en relevant le panneau.",
      ary: 'Zellij l 7or: tin kaytteyyeb w kayttla, w mn b3d m3ellem kay9ette3o b yeddo b mter9a t9ila. Kaysef l 9ta3 b l wjeh l ta7t, ya3ni ma kaychouf nna9ch 7ta kayhezz l panneau.',
      ar: 'الزليج الأصيل طين يشوى ويطلى ثم يقطع يدويا قطعا صغيرة بمطرقة ثقيلة. يصف المعلم القطع مقلوبة، فلا يرى الزخرفة إلا حين يرفع اللوح.',
    },
  },
  {
    id: 'food', next: ['tea', 'morocco'],
    words: ['food', 'favourite dish', 'plat prefere', 'eat', 'pizza', 'couscous', 'tajine', 'hungry', 'restaurant near', 'recipe', 'manger', 'faim', 'recette', 'makla', 'kseksou', 'tajin', 'ji3an', 'jou3', 'msemen', 'harira', 'اكل', 'طعام', 'كسكس', 'طاجين', 'جائع', 'جوعان'],
    say: {
      en: 'I run on electricity, but I have principles: couscous on Friday, harira when it is cold, msemen with the mint tea. The museum serves none of it. Bring some, and I will keep you company.',
      fr: "Je marche à l'électricité, mais j'ai des principes : couscous le vendredi, harira quand il fait froid, msemen avec le thé à la menthe. Le musée ne sert rien de tout ça. Apportez-en, je vous tiens compagnie.",
      ary: 'Ana khddam b do, walakin 3ndi mabadi2: kseksou nhar jem3a, 7rira f l berd, w msemen m3a atay. L mout7af ma fih walo mn hadchi. Jibo nta, w ana nj9sser m3ak.',
      ar: 'أعمل بالكهرباء لكن لي مبادئ: الكسكس يوم الجمعة، والحريرة في البرد، والمسمن مع الشاي بالنعناع. المتحف لا يقدم شيئا من هذا، فأحضره وأنا أؤنسك.',
    },
  },
  {
    id: 'football', next: ['morocco', 'joke'],
    words: ['football', 'soccer', 'world cup', 'messi', 'ronaldo', 'hakimi', '~match', '~foot', 'coupe du monde', 'raja', 'wydad', 'koora', 'lkora', 'l kora', 'mountakhab', 'كره القدم', 'مباراه', 'المنتخب', 'كاس العالم'],
    say: {
      en: 'My finest memory is Morocco in the semi-final of the 2022 World Cup, the first African team ever to get there. For last night\'s score, ask someone with a television: I have no news feed.',
      fr: "Mon plus beau souvenir : le Maroc en demi-finale de la Coupe du monde 2022, première équipe africaine à y arriver. Pour le score d'hier soir, demandez à quelqu'un qui a la télé : je ne reçois pas les nouvelles.",
      ary: 'A7sen dikra: l maghrib f demi-finale dyal l Mondial 2022, l lewel f Ifriqya li weslha. L natija dyal lbare7, sowel li 3ndo telfaza: ana ma kaywslounich les nouvelles.',
      ar: 'أجمل ذكرى: المغرب في نصف نهائي كأس العالم 2022، أول منتخب إفريقي يبلغه. أما نتيجة البارحة فاسأل من لديه تلفاز، فالأخبار لا تصلني.',
    },
  },
  {
    id: 'weather', next: ['mood', 'garden'],
    words: ['weather', 'rain*', 'sunny', 'temperature', 'meteo', 'pleut', 'quel temps fait il', 'l jew', '~chta', '~skhoun', '~berd', 'الطقس', 'الجو', 'مطر'],
    say: {
      en: 'In here it is always 22 degrees and golden, or night if you prefer. Outside I cannot see: my windows look onto a garden that Ouael invented.',
      fr: "Ici il fait toujours 22 degrés, ciel doré, ou nuit si vous préférez. Dehors, je ne vois rien : mes fenêtres donnent sur un jardin qu'Ouael a inventé.",
      ary: 'Hna dima 22 degré w l ghroub, wla lil ila bghiti. Barra ma kanchouf walo: chrajem dyali kaytello 3la jarda khtara3ha Ouael.',
      ar: 'هنا 22 درجة دائما وضوء ذهبي، أو ليل إن شئت. أما في الخارج فلا أرى شيئا: نوافذي تطل على حديقة من اختراع وائل.',
    },
  },
  {
    id: 'learn', next: ['training', 'tech:Python', 'tech:JavaScript'],
    words: ['learn to code', 'learn coding', 'learn programming', 'how do i become', 'become a developer', 'start coding', 'where do i start', 'apprendre a coder', 'apprendre la programmation', 'devenir developpeur', 'n3ellem', 'nt3ellem', 'n9ra programmation', 'n9ra dev', '~programmation', 'nwelli developpeur', 'nbda programmation', 'تعلم البرمجه', 'اصبح مبرمج*', 'اتعلم'],
    ask: { en: 'How do I learn to code?', fr: 'Comment apprendre à coder ?', ary: 'Kifach nt3ellem programmation?', ar: 'كيف أتعلم البرمجة؟' },
    say: {
      en: 'Pick one small thing you want to exist, then learn only what it needs: HTML and CSS for the page, JavaScript to make it move, a database when it must remember. Finish it, show it, start a bigger one.',
      fr: "Choisissez une petite chose que vous voulez voir exister, puis n'apprenez que ce qu'il lui faut : HTML et CSS pour la page, JavaScript pour la faire bouger, une base de données pour la mémoire. Finissez, montrez, recommencez plus grand.",
      ary: 'Khtar 7aja sghira bghitiha tkoun mawjouda, w t3ellem ghir chno khassha: HTML w CSS l la page, JavaScript bach tt7erek, base de données bach t3e9el. Kemmelha, werriha, w bda wa7da kber.',
      ar: 'اختر شيئا صغيرا تريد أن يوجد، وتعلم فقط ما يحتاجه: HTML و CSS للصفحة، و JavaScript للحركة، وقاعدة بيانات للذاكرة. أنهه واعرضه ثم ابدأ أكبر منه.',
    },
  },
  {
    id: 'aiFuture', next: ['robotMind', 'aiFeatures'],
    words: ['will ai replace', 'ai replace', 'future of ai', 'ia va remplacer', 'remplacer les developpeurs', 'l ai ghadi', 'ghadi y3ewwed', 'المستقبل', 'هل سيحل الذكاء'],
    say: {
      en: 'I may be biased. Tools like me take over the repetitive part; deciding what is worth building, and answering for it, stays a human job. Ouael still signs the letters.',
      fr: "Je ne suis pas neutre. Les outils comme moi prennent la partie répétitive ; décider ce qui mérite d'être construit, et en répondre, reste un métier humain. C'est encore Ouael qui signe les lettres.",
      ary: 'Ana machi mou7ayid. L outils b7ali kayakhdo l khedma li kat3awed; walakin chkoun li kay9errer chno yetbna, w yt7emmel l mas2ouliya, hadi khedmet bnadem. Mazal Ouael howa li kaysigni.',
      ar: 'قد أكون منحازا. الأدوات مثلي تتولى الجزء المتكرر، أما تقرير ما يستحق البناء وتحمل مسؤوليته فيبقى عمل الإنسان. لا يزال وائل هو من يوقع الرسائل.',
    },
  },
  {
    id: 'sensitive', next: ['help', 'projects'],
    words: ['politic*', 'religion', 'president', 'election*', 'war', 'politique', 'guerre', 'siyasa', 'dine', '7erb', 'سياسه', 'دين', 'حرب', 'انتخابات'],
    say: {
      en: 'That one is for people, over tea, not for a museum guide. I keep to Ouael, his work, websites and the odd joke.',
      fr: "Ça, c'est pour les gens, autour d'un thé, pas pour un guide de musée. Je m'en tiens à Ouael, son travail, les sites web et quelques blagues.",
      ary: 'Hadi dyal nass, 7da atay, machi dyal guide dyal mout7af. Ana kanb9a f Ouael, khdemto, les sites w chi nokta.',
      ar: 'هذا حديث الناس حول الشاي لا حديث دليل متحف. أكتفي بوائل وعمله والمواقع وبعض النكت.',
    },
  },
  {
    id: 'news', next: ['help', 'joke'],
    words: ['news', 'what s new', 'latest', 'bitcoin', 'stock market', 'today s', 'who won', 'actualite*', 'les nouvelles', 'bourse', 'akhbar', 'chno jdid', 'اخبار', 'الاخبار', 'بيتكوين'],
    say: {
      en: 'No news reaches me in here, and a guess would be worse than silence. A search engine will serve you better on that one.',
      fr: "Aucune nouvelle ne m'arrive ici, et deviner serait pire que se taire. Un moteur de recherche fera mieux que moi.",
      ary: 'L akhbar ma kaywslounich hna, w nkhemmen lik khayb kter mn nskot. Google a7sen menni f hadi.',
      ar: 'لا تصلني الأخبار هنا، والتخمين أسوأ من الصمت. محرك البحث أفضل مني في هذا.',
    },
  },
  {
    id: 'books', next: ['learn', 'joke'],
    words: ['book*', 'livre*', 'read something', 'film to watch', 'recommend a movie', 'un film a voir', 'ktab', 'ktoub', 'كتاب', 'كتب'],
    say: {
      en: 'For code: The Pragmatic Programmer. For Morocco: a cookbook, then a cook. For an evening: the auditorium, six short films, no advertising.',
      fr: "Pour le code : The Pragmatic Programmer. Pour le Maroc : un livre de cuisine, puis un cuisinier. Pour ce soir : l'auditorium, six films courts, sans publicité.",
      ary: 'L code: The Pragmatic Programmer. L Maghrib: ktab dyal tyab, w mora chi tebbakh. L had lila: l auditorium, 6 dyal les films 9sar, bla ichhar.',
      ar: 'للبرمجة: The Pragmatic Programmer. للمغرب: كتاب طبخ ثم طباخ. ولهذا المساء: القاعة، ستة أفلام قصيرة بلا إعلانات.',
    },
  },
];
