/**
 * What Zelli knows about Ouael. One object per subject:
 * `words` to recognize it (`word*` = prefix, `~word` = a hint only, phrases allowed),
 * `ask` = the question as a one-tap chip, `say` = the answer, `next` = subjects to
 * propose afterwards, `action` = button that comes with it, `weight` < 1 = a broad
 * subject that gives way to a precise one. Languages: English, French, Darija,
 * Arabic. {placeholders} are filled from museumContent.js.
 */
export const OUAEL = [
  {
    id: 'owner', action: 'visit:reception', next: ['skills', 'best', 'career'],
    words: ['who is ouael', 'who is he', 'who is this', 'about him', 'what does he do', 'que fait il', 'il fait quoi', 'chno kaydir f 7yato', 'the owner', 'about ouael', 'qui est ouael', 'qui est il', 'qui est ce', 'c est qui', 'chkoun ouael', 'chkoun howa', 'chkoun hada', 'chkoun mol*', '~ouael', '~wael', 'من هو', '~وائل', 'ماذا يفعل', 'شكون وائل', 'شكون هذا'],
    ask: { en: 'Who is Ouael?', fr: 'Qui est Ouael ?', ary: 'Chkoun Ouael?', ar: 'من هو وائل؟' },
    say: {
      en: '{owner} is a software and IT systems engineer from {location}. He builds the whole thing: the database, the server, the screen, and sometimes a museum around it.',
      fr: "{owner} est ingénieur logiciel et systèmes d'information, basé à {location}. Il construit tout : la base de données, le serveur, l'écran, et parfois un musée autour.",
      ary: '{owner} mouhandis dyal software w systèmes, mn {location}. Kaysayeb kolchi: la base de données, serveur, l écran, w chi merrat mout7af kaml.',
      ar: '{owner} مهندس برمجيات ونظم معلومات من {location}. يبني كل شيء: قاعدة البيانات والخادم والشاشة، وأحيانا متحفا كاملا حولها.',
    },
  },
  {
    id: 'skills', action: 'visit:skills', next: ['best', 'whyHim', 'career'],
    words: ['skill*', 'stack', '~tech*', 'technologies', 'framework*', 'languages does he', 'competence*', 'langage*', 'programming language*', 'what does he know', 'what can he do', 'chno kay3ref', 'ach kay3ref', 'maharat', 'مهارات', 'تقنيات', 'ماذا يعرف', 'شنو كيعرف'],
    ask: { en: 'What are his skills?', fr: 'Quelles sont ses compétences ?', ary: 'Chno kay3ref ydir?', ar: 'ما هي مهاراته؟' },
    say: {
      en: 'Four pillars: {skills}. Name one and I will show you where he used it.',
      fr: "Quatre piliers : {skills}. Donnez-m'en un et je vous montre où il l'a utilisé.",
      ary: 'Rb3a dyal les piliers: {skills}. Goul liya wa7ed w nwerrik fin khdem bih.',
      ar: 'أربعة محاور: {skills}. اذكر واحدا وسأريك أين استعمله.',
    },
  },
  {
    id: 'career', action: 'visit:tl-kyntus', next: ['education', 'currentJob', 'cv'],
    words: ['career', 'injaz*', 'achievement*', 'accomplishment*', 'ce qu il a accompli', 'experience*', 'background', 'journey', 'parcours', 'where did he work', 'worked before', 'work history', 'ou a t il travaille', 'fin khdem', 'fin kan khdam', 'tajriba', 'l parcours', 'مسار', 'خبره', 'تجربه', 'اين عمل'],
    ask: { en: 'Where has he worked?', fr: 'Quel est son parcours ?', ary: 'Fin khdem 9bel?', ar: 'أين عمل من قبل؟' },
    say: {
      en: 'Today: {current}. Before that: {past}. The whole journey is in the long wall of the career wing, one niche and one object per step.',
      fr: "Aujourd'hui : {current}. Avant : {past}. Tout le parcours est dans le long mur de l'aile carrière : une niche et un objet par étape.",
      ary: 'Daba: {current}. 9bel: {past}. L parcours kaml f l 7it twil dyal career wing, kol mer7la b nich w 7aja dyalha.',
      ar: 'حاليا: {current}. قبل ذلك: {past}. المسار كله في الجدار الطويل في جناح المسيرة، لكل محطة كوة وقطعة.',
    },
  },
  {
    id: 'currentJob', action: 'visit:tl-kyntus', next: ['best', 'availability'],
    words: ['current job', 'current position', 'current role', 'poste actuel', 'where does he work', 'what does he do now', 'work* now', 'employer', 'ou travaille', 'travaille ou', 'son travail', 'son poste', 'fin khdam', 'fin kheddam', 'chno khdemtou', 'khdam daba', 'اين يعمل', 'وظيفته', 'فين خدام'],
    ask: { en: 'Where does he work now?', fr: "Où travaille-t-il aujourd'hui ?", ary: 'Fin khdam daba?', ar: 'أين يعمل الآن؟' },
    say: {
      en: '{current}, since 2026. He builds their billing, quality and production platforms; some runs chew through more than 100,000 rows.',
      fr: '{current}, depuis 2026. Il y construit les plateformes de facturation, de qualité et de production ; certains traitements avalent plus de 100 000 lignes.',
      ary: '{current}, mn 2026. Kaysayeb lihom les plateformes dyal l facturation, l qualité w la production; kaynin traitements fihom kter mn 100 000 ligne.',
      ar: '{current}، منذ 2026. يبني منصات الفوترة والجودة والإنتاج، وبعض المعالجات تتجاوز 100 ألف سطر.',
    },
  },
  {
    id: 'education', action: 'visit:tl-supmti', next: ['career', 'skills'],
    words: ['education', 'stud*', 'school', 'university', 'degree', 'diplom*', 'etude*', 'ecole', 'formation', 'universite', 'fin 9ra', 'chno 9ra', '9raya', '9ra', 'qra', 'madrasa', 'دراسه', 'درس', 'شهاده', 'مدرسه', 'جامعه'],
    ask: { en: 'What did he study?', fr: 'Quelles études a-t-il faites ?', ary: 'Chno 9ra w fin?', ar: 'ماذا درس؟' },
    say: {
      en: 'Two diplomas: full-stack development at OFPPT ISTA Lazaret (2021 to 2023), then an engineering degree in information systems at SUPMTI Oujda (2023 to 2026).',
      fr: "Deux diplômes : développement full stack à l'OFPPT ISTA Lazaret (2021 à 2023), puis un diplôme d'ingénieur en systèmes d'information à SUPMTI Oujda (2023 à 2026).",
      ary: 'Jouj diplomes: développement full stack f OFPPT ISTA Lazaret (2021 l 2023), w mn b3d diplôme d ingénieur f systèmes d information f SUPMTI Oujda (2023 l 2026).',
      ar: 'شهادتان: تطوير الويب في OFPPT ISTA Lazaret (من 2021 إلى 2023)، ثم شهادة مهندس في نظم المعلومات من SUPMTI بوجدة (من 2023 إلى 2026).',
    },
  },
  {
    id: 'experienceYears', next: ['career', 'projects'],
    words: ['how many years', 'years of experience', 'how long has he', 'since when', 'combien d annees', 'depuis quand', 'annees d experience', 'ch7al mn 3am', 'ch7al dyal l experience', 'mn imta', 'chhal f l khdma', 'كم سنه', 'منذ متى', 'سنوات'],
    say: {
      en: 'He started training as a developer in 2021 and has shipped for paying clients since 2023: more than seven platforms in production as a freelancer, and enterprise systems since.',
      fr: 'Il a commencé sa formation de développeur en 2021 et livre pour de vrais clients depuis 2023 : plus de sept plateformes en production en freelance, puis des systèmes d\'entreprise.',
      ary: 'Bda kayt3ellem développement f 2021, w mn 2023 w howa kaykhdem m3a clients: kter mn 7 dyal les plateformes f production, w mn b3d systèmes dyal charikat.',
      ar: 'بدأ التكوين كمطور سنة 2021، ويعمل مع عملاء حقيقيين منذ 2023: أكثر من سبع منصات في الإنتاج، ثم أنظمة للشركات.',
    },
  },
  {
    id: 'whyHim', action: 'letter', next: ['best', 'process', 'availability'],
    words: ['why him', 'why should', 'why ouael', 'strength*', 'what makes him', 'is he good', 'can i trust', 'pourquoi lui', 'pourquoi ouael', 'points forts', 'est il bon', '3lach howa', '3lach ouael', 'wach mezyan', 'wach m9ad', 'wach n9der ntiq', 'لماذا هو', 'هل هو جيد'],
    ask: { en: 'Why work with him?', fr: 'Pourquoi travailler avec lui ?', ary: '3lach nkhdem m3ah?', ar: 'لماذا أعمل معه؟' },
    say: {
      en: 'Because one person understands the whole chain. He designs the data, writes the server, draws the screen and puts it online, so nothing gets lost between two teams. You are standing in the proof.',
      fr: "Parce qu'une seule personne comprend toute la chaîne. Il conçoit les données, écrit le serveur, dessine l'écran et met en ligne : rien ne se perd entre deux équipes. Vous êtes debout dans la preuve.",
      ary: '7it wa7ed bou7do fahem l chaîne kamla: les données, serveur, l écran w l mise en ligne. Ma kaydi3 walo bin jouj équipes. W nta daba wa9ef f dalil.',
      ar: 'لأن شخصا واحدا يفهم السلسلة كلها: البيانات والخادم والشاشة والنشر، فلا يضيع شيء بين فريقين. وأنت تقف الآن داخل الدليل.',
    },
  },
  {
    id: 'availability', action: 'letter', next: ['process', 'cv', 'whyHim'],
    words: ['consult*', 'mission*', 'conseil', 'available', 'availability', 'freelance*', 'hire him', 'recruit*', 'looking for a dev*', 'cherche un dev*', 'cherche un ingenieur', 'kan9leb 3la dev*', 'job offer', 'internship', 'disponible', 'disponibilite', 'recrut*', 'embauch*', 'offre d emploi', 'stage', 'cdi', 'wach khawi', 'wach mfre*', 'wach ye9der ykhdem', 'kay9leb 3la khdma', 'nkhdem m3a*', 'nkhdmo m3a*', 'work together', 'travailler ensemble', 'متاح', 'توظيف', 'عرض عمل', 'فرصه'],
    ask: { en: 'Is he available?', fr: 'Est-il disponible ?', ary: 'Wach khawi daba?', ar: 'هل هو متاح؟' },
    say: {
      en: 'He is open to engineering roles and a few selected freelance projects. Tell him about yours in a letter and he will answer you honestly.',
      fr: "Il est ouvert aux postes d'ingénieur et à quelques projets freelance choisis. Décrivez-lui le vôtre dans une lettre, il vous répondra franchement.",
      ary: 'Mefto7 l les postes d ingénieur w chi projets freelance mkhtarin. Chre7 lih dyalek f bra, w yjawbek b sara7a.',
      ar: 'هو منفتح على وظائف الهندسة وبعض المشاريع الحرة المختارة. اشرح له مشروعك في رسالة وسيجيبك بصراحة.',
    },
  },
  {
    id: 'location', next: ['remote', 'oujda', 'contact'],
    words: ['where does he live', 'where is he from', 'where is he', 'based', 'his city', 'country', 'ou habite', 'il habite', 'd ou vient', 'son pays', 'quelle ville', 'fin saken', 'fin sakn', 'mnin howa', 'sakn', 'اين يسكن', 'يسكن', 'من اين', 'مدينه', 'فين ساكن'],
    ask: { en: 'Where does he live?', fr: 'Où habite-t-il ?', ary: 'Fin saken?', ar: 'أين يسكن؟' },
    say: {
      en: 'In {location}, in the far east of the country. He works from there with clients in Paris and elsewhere.',
      fr: "À {location}, tout à l'est du pays. De là, il travaille avec des clients à Paris et ailleurs.",
      ary: 'F {location}, f cherq dyal l bled. Mn temma kaykhdem m3a clients f Paris w blayes khrin.',
      ar: 'في {location}، أقصى شرق البلاد. ومن هناك يعمل مع عملاء في باريس وغيرها.',
    },
  },
  {
    id: 'remote', action: 'letter', next: ['process', 'availability'],
    words: ['remote*', 'from abroad', 'other country', 'abroad', 'time zone', 'a distance', 'distance', 'teletravail', 'etranger', 'mn be3d', 'mn b3id', 'barra lmaghrib', 'f l kharij', 'عن بعد', 'خارج المغرب', 'الخارج'],
    say: {
      en: 'Yes, he works remotely. Paris clients and Oujda clients got the same treatment: a clear plan, regular versions to try, and a direct line to the person who writes the code.',
      fr: "Oui, il travaille à distance. Clients de Paris ou d'Oujda, même méthode : un plan clair, des versions régulières à essayer, et un contact direct avec celui qui écrit le code.",
      ary: 'Ah, kaykhdem remote. Clients dyal Paris wla dyal Oujda b7al b7al: plan wade7, versions tjerrebhom f kol mer7la, w kathder nichan m3a li kaykteb l code.',
      ar: 'نعم، يعمل عن بعد. عملاء باريس أو وجدة بالطريقة نفسها: خطة واضحة، ونسخ تجربها بانتظام، وتواصل مباشر مع من يكتب الكود.',
    },
  },
  {
    id: 'spokenLanguages', action: 'letter', next: ['contact', 'languages'],
    words: ['does he speak', 'his english', 'his french', 'parle t il', 'il parle', 'son anglais', 'wach kayhder', 'kayhder b', 'هل يتكلم', 'هل يتحدث'],
    say: {
      en: 'My notes do not list his spoken languages, but write to him in Arabic, French or English: his work with Paris and Oujda needs them.',
      fr: "Mes notes ne listent pas ses langues parlées, mais écrivez-lui en arabe, français ou anglais : son travail entre Paris et Oujda en a besoin.",
      ary: 'F l ma3loumat dyali ma kaynach les langues li kayhder, walakin kteb lih b l 3arbiya, français wla anglais: khdemtou bin Paris w Oujda kat7tajhom.',
      ar: 'لا تذكر ملاحظاتي اللغات التي يتحدثها، لكن اكتب له بالعربية أو الفرنسية أو الإنجليزية: عمله بين باريس ووجدة يحتاجها.',
    },
  },
  {
    id: 'private', action: 'letter', next: ['owner', 'contact'],
    words: ['how old is', 'his age', 'married', 'girlfriend', 'wife', 'salary', 'phone number', 'his phone', 'whatsapp', 'quel age a t il', 'son age', 'marie', 'salaire', 'son numero', 'telephone', 'ch7al f 3omrou', '3omrou', 'mzewwej', 'nemr*', 'nmra', 'numero de telephone', 'numero dyalo', 'kam 3omro', 'عمره', 'متزوج', 'راتب', 'رقم هاتف*', 'رقمه'],
    say: {
      en: 'That is his to share, not mine: I keep no private details. Write him a line and he can tell you himself.',
      fr: "C'est à lui de le dire, pas à moi : je ne garde rien de privé. Écrivez-lui un mot et il vous répondra lui-même.",
      ary: 'Hadi 7aja kheseh howa ygoulha, machi ana: ma kan7tafedch b les infos chekhsiya. Kteb lih w yjawbek b rasso.',
      ar: 'هذا شأنه هو لا شأني: لا أحتفظ بمعلومات شخصية. اكتب له وسيجيبك بنفسه.',
    },
  },
  {
    id: 'contact', action: 'letter', next: ['availability', 'github'],
    words: ['call him', 'call you', 'l appeler', 'transmettre', 'un message', 'pass a message', 'tell him', 'contact*', 'email', 'e mail', '~mail', 'send a message', 'send him', 'lui envoyer', 'nsift lih', 'a message', 'letter', 'write to him', 'reach him', 'talk to him', 'speak to him', 'joindre', 'ecrire', 'lui parler', 'lettre', 'nhder m3ah', 'nhdr m3ah', 'nkteb lih', 'nkteb', 'ntwasel*', 'ntasel', 'nsifet', 'nsift', 'risala', 'bra', 'bria', 'wri9a', 'wer9a', 'n3eyet lih', '3ayet', 'تواصل', 'اتواصل', 'نهضر معاه', 'ندوي معاه', 'اتصال', 'اتصل', 'رساله', 'مراسله', 'اكتب له', 'ايميل'],
    ask: { en: 'How do I contact him?', fr: 'Comment le contacter ?', ary: 'Kifach ntwasel m3ah?', ar: 'كيف أتواصل معه؟' },
    say: {
      en: 'I carry letters. Take this sheet, write what you like, and I will fold it and fly it to Ouael.',
      fr: "Je porte les lettres. Prenez cette feuille, écrivez ce que vous voulez, je la plie et je la fais voler jusqu'à Ouael.",
      ary: 'Ana li kanwessel les lettres. Hak l wer9a, kteb li bghiti, w ana ntwiha w ntiyyerha l Ouael.',
      ar: 'أنا ساعي البريد هنا. خذ هذه الورقة واكتب ما تشاء، وسأطويها وأطير بها إلى وائل.',
    },
  },
  {
    id: 'github', action: 'link:github', next: ['projects', 'built'],
    words: ['github', 'git hub', 'source code', 'his code', 'son code', 'linkedin', 'social media', 'instagram', 'ses reseaux', 'code source', 'l code dyalo', 'facebook', 'كود', 'لينكد*'],
    say: {
      en: 'His code lives on GitHub under the name elabdiouael. This button opens it in a new tab.',
      fr: 'Son code est sur GitHub, sous le nom elabdiouael. Ce bouton l\'ouvre dans un nouvel onglet.',
      ary: 'L code dyalo f GitHub, b smiyt elabdiouael. Had l bouton kay7ello f onglet jdid.',
      ar: 'شيفرته على GitHub باسم elabdiouael. هذا الزر يفتحها في نافذة جديدة.',
    },
  },
  {
    id: 'cv', action: 'do:cv', next: ['career', 'education', 'availability'],
    words: ['cv', 'resume', 'curriculum', 'biography', 'sira datiya', 'السيره', 'سيره'],
    ask: { en: 'Show me his CV', fr: 'Montre-moi son CV', ary: 'Werrini l CV dyalo', ar: 'أرني سيرته الذاتية' },
    say: {
      en: 'His CV covers the big wall of the career wing, and you can also open it right here.',
      fr: "Son CV occupe le grand mur de l'aile carrière, et vous pouvez aussi l'ouvrir d'ici.",
      ary: 'L CV dyalo f l 7it l kbir dyal career wing, w t9der t7ello ta mn hna.',
      ar: 'سيرته الذاتية تغطي الجدار الكبير في جناح المسيرة، ويمكنك فتحها من هنا أيضا.',
    },
  },
  {
    id: 'projects', action: 'visit:kyntus-nexus', next: ['best', 'project:diagblood', 'project:safevision'],
    words: ['l khedma dyalo', 'nchouf l khedma', 'son travail', 'project*', 'projet*', 'portfolio pieces', 'his work', 'what has he built', 'realisation*', 'machari3', 'mchari3', 'chno sayeb', 'chno dar', 'khdemto', 'مشروع', 'مشاريع', 'اعماله', 'انجازات'],
    ask: { en: 'What are his projects?', fr: 'Quels sont ses projets ?', ary: 'Chno les projets dyalo?', ar: 'ما هي مشاريعه؟' },
    say: {
      en: 'Six are showing in the cinema: {projects}. Name one and I will tell you its story.',
      fr: 'Six passent au cinéma : {projects}. Donnez-moi un nom et je vous raconte.',
      ary: '6 kaydouzo f l cinema: {projects}. Goul liya smiya w n3awed lik l 9issa.',
      ar: 'ستة تعرض في السينما: {projects}. اذكر اسما وسأحكي لك قصته.',
    },
  },
  {
    id: 'best', action: 'visit:kyntus-nexus', next: ['project:k-qualite', 'project:diagblood', 'skills'],
    words: ['something cool', 'impress me', 'impressionne moi', 'surprise me', 'chi 7aja wa3ra', 'best project', 'best work', 'biggest', 'most important', 'favourite', 'favorite', 'proud*', 'start with', 'meilleur*', 'prefere', 'plus grand projet', 'plus important', 'a7sen', '7sen', 'ahsan', 'akbar projet', 'kbar projet', 'افضل', 'افضل اعماله', 'احسن', 'اكبر'],
    ask: { en: 'Show me the best project', fr: 'Montre-moi le meilleur projet', ary: 'Werrini a7sen projet', ar: 'أرني أفضل مشروع' },
    say: {
      en: 'I would start with {best}. It turns piles of Excel files, more than 100,000 rows a run, into checked invoices. It has the big screen in the auditorium.',
      fr: "Je commencerais par {best}. Il transforme des piles de fichiers Excel, plus de 100 000 lignes à la fois, en factures vérifiées. Il a le grand écran de l'auditorium.",
      ary: 'Ana kanbda b {best}. Kayakhod chouha dyal les fichiers Excel, kter mn 100 000 ligne f merra, w kayrddhom factures m7a99in. 3ndo l écran l kbir dyal l auditorium.',
      ar: 'أنصحك بالبدء بـ {best}. يحول أكواما من ملفات Excel، أكثر من 100 ألف سطر في المرة، إلى فواتير مدققة. وله الشاشة الكبيرة في القاعة.',
    },
  },
  {
    id: 'clients', next: ['project:meca-sanaati', 'whyHim'],
    words: ['clinique*', 'clinic*', 'work with companies', 'des entreprises', 'charikat', 'client*', 'customer*', 'in paris', 'a paris', 'f paris', 'who did he work for', 'references', 'testimonial*', 'zaba2in', 'zbayen', 'm3a men khdem', 'عملاء', 'زبناء'],
    say: {
      en: 'A telecom company with its billing, a medical clinic whose 70-table system he moved to React, a travel agency, a training platform, and clients in Paris.',
      fr: 'Une société télécom et sa facturation, une clinique dont il a migré le système de 70 tables vers React, une agence de voyage, une plateforme de formation, et des clients à Paris.',
      ary: 'Charika dyal télécom w l facturation dyalha, clinique li dowwez lih système dyal 70 table l React, agence de voyage, plateforme dyal formation, w clients f Paris.',
      ar: 'شركة اتصالات ونظام فوترتها، وعيادة نقل نظامها المكون من 70 جدولا إلى React، ووكالة أسفار، ومنصة تكوين، وعملاء في باريس.',
    },
  },
  {
    id: 'training', action: 'visit:tl-encg', next: ['availability', 'contact'],
    words: ['training', 'trainer', 'workshop*', 'teach*', 'course', 'talk', 'conference', 'formateur', 'formation ia', 'atelier*', 'cours', 'donne des cours', 'kay9erri', 'y9erri', 'n9ra 3ndo', 'warcha', 'دوره', 'ورشه', 'يدرس', 'تكوين'],
    say: {
      en: 'He teaches too: Python and machine learning at Seomaniak, and workshops on software engineering and AI at ENCG Oujda with Risen Club. Write to him to plan one.',
      fr: "Il enseigne aussi : Python et machine learning chez Seomaniak, et des ateliers de génie logiciel et d'IA à l'ENCG Oujda avec Risen Club. Écrivez-lui pour en organiser un.",
      ary: 'Kay9erri ta howa: Python w machine learning f Seomaniak, w ateliers dyal software w l AI f ENCG Oujda m3a Risen Club. Kteb lih ila bghiti tnedmo wa7ed.',
      ar: 'يدرّس أيضا: Python والتعلم الآلي في Seomaniak، وورشات في هندسة البرمجيات والذكاء الاصطناعي في ENCG وجدة مع Risen Club. اكتب له لتنظيم واحدة.',
    },
  },
];
