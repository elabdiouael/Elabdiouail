/**
 * What the robot understands without an AI key. Each intent: words to look for
 * (`word*` matches a prefix; phrases are allowed) in English, French, Darija and
 * Arabic, and the action offered with the answer. The first best score wins, so
 * specific intents come before general ones. Answers live in replies.*.js.
 */
export const INTENTS = [
  { id: 'price', action: 'services', words: ['price*', 'cost*', 'how much', 'budget', 'prix', 'combien', 'tarif*', 'devis', 'chhal', 'ch7al', 'taman', 'thaman', 'سعر', 'ثمن', 'كم', 'تكلفة', 'شحال'] },
  { id: 'order', action: 'services', words: ['website*', 'web site', 'site web', 'site', 'a site', 'order', 'hire', 'commande*', 'commander', 'demande', 'creer', 'build me', 'service*', 'siteweb', 'khedma', 'khdma', 'nsayeb', 'nqad', 'ngad', 'ngadha', 'moqi3', 'moki3', 'موقع', 'طلب', 'خدمة', 'خدمات'] },
  { id: 'contact', action: 'letter', words: ['contact*', 'email', 'e mail', 'mail', 'message', 'letter', 'write to', 'reach', 'talk to him', 'joindre', 'ecrire', 'lettre', 'nhder*', 'nhdr*', 'nkteb*', 'ntwasel', 'ntasel', 'nsift*', 'risala', 'wri9a', 'warqa', 'n3eyet', 'تواصل', 'اتصال', 'رسالة', 'مراسلة', 'اكتب'] },
  { id: 'cv', action: 'visit:cv-header', words: ['cv', 'resume', 'curriculum', 'سيرة'] },
  { id: 'availability', action: 'letter', words: ['available', 'availability', 'freelance', 'job', 'recruit*', 'disponible', 'disponibilite', 'recrut*', 'embauch*', 'emploi', 'poste', 'wach khawi', 'kay9leb', 'متاح', 'توظيف', 'عمل'] },
  { id: 'career', action: 'visit:tl-kyntus', words: ['career', 'experience*', 'work* at', 'company', 'education', 'study', 'studied', 'school', 'degree', 'diplom*', 'parcours', 'etude*', 'ecole', 'travaille', 'khdam', 'fin khdam', '9ra', 'qra', '9raya', 'خبرة', 'دراسة', 'مسار', 'يعمل', 'درس'] },
  { id: 'skills', action: 'visit:skills', words: ['skill*', 'stack', 'tech*', 'language*', 'framework*', 'competence*', 'langage*', 'chno kay3ref', 'ach kay3ref', 'kay3ref', 'مهارات', 'تقنيات', 'لغات'] },
  { id: 'best', action: 'visit:kyntus-nexus', words: ['best project', 'biggest', 'favourite', 'favorite', 'proud', 'meilleur*', 'prefere', 'a7sen', '7sen', 'ahsan', 'افضل'] },
  { id: 'projects', action: 'visit:kyntus-nexus', words: ['project*', 'projet*', 'work', 'works', 'realisation*', 'film*', 'machari3', 'mchari3', 'dar chi', 'مشروع', 'مشاريع', 'اعمال'] },
  { id: 'robot', words: ['who are you', 'your name', 'are you', 'robot', 'qui es tu', 'ton nom', 'tu es qui', 'chkoun nta', 'chkon nta', 'smitek', 'smiytek', 'من انت', 'اسمك', 'روبوت'] },
  { id: 'built', words: ['this museum', 'how was', 'made of', 'built with', 'three js', 'webgl', 'ce musee', 'comment est fait', 'had l mout7af', 'mout7af', 'met7af', 'المتحف'] },
  { id: 'rooms', words: ['where', 'room*', 'map', 'visit', 'tour', 'ou est', 'plan', 'salle*', 'fin', 'fayn', 'cinema', 'sinima', 'اين', 'خريطة', 'سينما'] },
  { id: 'help', words: ['help', 'what can you do', 'controls', 'keys', 'aide', 'aider', 'que peux tu', 'what do you do', 'touches', '3awen*', 'chno te9der', 'ach te9der', 'مساعدة', 'ماذا تفعل'] },
  { id: 'location', words: ['live', 'lives', 'based', 'country', 'city', 'remote', 'morocco', 'habite', 'ville', 'pays', 'maroc', 'distance', 'sakn', 'saken', 'lmaghrib', 'المغرب', 'يسكن', 'مدينة'] },
  { id: 'owner', action: 'visit:reception', words: ['who is', 'who s', 'ouael', 'wael', 'wail', 'about him', 'the owner', 'qui est', 'chkoun', 'chkon', 'من هو', 'وائل'] },
  { id: 'joke', words: ['joke', 'funny', 'blague', 'drole', 'nokta', 'dehekni', 'نكتة'] },
  { id: 'thanks', words: ['thank*', 'thx', 'merci', 'chokran', 'choukran', 'shukran', 'lah y3ti*', 'bsa7a', 'شكرا'] },
  { id: 'bye', words: ['bye', 'goodbye', 'see you', 'au revoir', 'a bientot', 'bslama', 'beslama', 'وداعا', 'مع السلامة'] },
  { id: 'hello', words: ['hello', 'hi', 'hey', 'good morning', 'bonjour', 'salut', 'bonsoir', 'coucou', 'salam', 'slm', 'ahlan', 'labas', 'cv labas', 'cha va', 'ca va', 'سلام', 'مرحبا', 'اهلا'] },
];
