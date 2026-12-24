/** What Zelli knows about ordering a website. Same shape as ouael.js. Never a price or a date: Ouael gives those. */
export const WEBSITES = [
  {
    id: 'order', weight: 0.5, action: 'services', next: ['which', 'price', 'process'],
    words: ['projet a lui confier', 'projet a confier', 'confier un projet', 'a project for him', 'hire him to build', 'quels services', 'vos services', 'what services', 'your services', 'services dyalkom', 'خدماتكم', 'i want a website', 'i need a website', 'website*', 'site', 'order a', 'build me', 'something like', 'can we start', 'how do we start', 'je veux vendre', 'bghit nbi3', 'nbdaw', 'idea', 'startup', 'une idee', '3ndi fikra', 'fikra', 'make me', 'commande*', 'commander', 'creer un', 'veux un site', 'voudrais un site', 'besoin d un site', 'faire un site', 'service*', 'siteweb', 'bghit site', 'bghit nsayeb', 'bghit nqad', 'nsayeb', 'nqad', 'nqado', 'ngad', 'ngadha', 'khedma', 'khdma', 'moqi3', 'moki3', 'talab', 'اريد موقع', 'بغيت موقع', 'موقع', 'طلب', 'خدمه', 'خدمات'],
    ask: { en: 'I want a website', fr: 'Je veux un site web', ary: 'Bghit site web', ar: 'أريد موقعا' },
    say: {
      en: 'With pleasure. There are four kinds: {services}. Pick one, tick what you need, and I bring the sheet to Ouael.',
      fr: 'Avec plaisir. Il y a quatre types : {services}. Choisissez, cochez ce qu\'il vous faut, et je porte la feuille à Ouael.',
      ary: 'Mer7ba! Kaynin rb3a dyal l anwa3: {services}. Khtar wa7ed, 3ellem 3la li khassek, w ana nwessel l wer9a l Ouael.',
      ar: 'بكل سرور. هناك أربعة أنواع: {services}. اختر واحدا وحدد ما تحتاجه، وسأحمل الورقة إلى وائل.',
    },
  },
  {
    id: 'which', action: 'services', next: ['price', 'duration', 'prepare'],
    words: ['l far9', 'simple or dynamic', 'simple ou dynamique', 'simple et dynamique', 'simple et un site dynamique', 'simple w dynamique', 'vitrine et un site dynamique', 'vitrine et dynamique', 'which kind', 'la difference', 'type de site', 'what do you suggest', 'what do you recommend', 'que me conseillez vous', 'tu me conseilles', 'chno katnse7ni', 'nse7ni', 'which type', 'which one', 'what kind of website', 'help me choose', 'quel type', 'quelle difference', 'lequel', 'aide moi a choisir', 'ina wa7ed', 'ina no3', 'ach mn no3', 'chno l fer9', 'lfer9', 'nkhtar', 'اي نوع', 'الفرق', 'ايهم'],
    ask: { en: 'Which kind do I need?', fr: 'Quel type me faut-il ?', ary: 'Ina no3 khassni?', ar: 'أي نوع أحتاج؟' },
    say: {
      en: 'Ask yourself one thing. Only showing who you are? Simple. Changing content yourself or taking bookings? Dynamic. Selling products? Online shop. Running a company\'s daily work? Enterprise.',
      fr: 'Posez-vous une question. Juste montrer qui vous êtes ? Site vitrine. Modifier vous-même ou prendre des réservations ? Dynamique. Vendre ? Boutique. Faire tourner une entreprise ? Plateforme.',
      ary: 'Sowel rassek so2al wa7ed. Bghiti ghir t3erref b rassek? Simple. Bghiti tbeddel l contenu wla takhod réservations? Dynamique. Bghiti tbi3? E-commerce. Bghiti tsayer charika? Entreprise.',
      ar: 'اسأل نفسك سؤالا واحدا. تعريف فقط؟ موقع بسيط. تغيير المحتوى بنفسك أو استقبال حجوزات؟ ديناميكي. بيع؟ متجر. تسيير شركة؟ منصة.',
    },
  },
  {
    id: 'price', action: 'services', next: ['which', 'process', 'payment'],
    words: ['price*', 'pricing', 'cost', 'costs', 'how much', 'budget', 'quote', 'cheap', 'expensive', 'prix', 'combien ca coute', 'combien coute', 'ca coute', 'c est combien', '~combien', 'tarif*', 'devis', 'pas cher', 'ch7al taman', 'ch7al kaydir', 'b ch7al', 'bch7al', '~ch7al', 'taman', 'thaman', 'rkhis', 'ghali', 'سعر', 'ثمن', 'بكم', '~كم', 'تكلفه', 'شحال'],
    ask: { en: 'How much does it cost?', fr: 'Combien ça coûte ?', ary: 'B ch7al?', ar: 'كم التكلفة؟' },
    say: {
      en: 'I never invent a number. The price follows the work: how many pages, accounts, payments, languages. Fill in the order sheet and Ouael answers with a real quote.',
      fr: "Je n'invente jamais un chiffre. Le prix suit le travail : pages, comptes, paiements, langues. Remplissez le bon de commande et Ouael répond avec un vrai devis.",
      ary: 'Ma kankhtare3ch ra9m. Taman kaytbe3 l khedma: ch7al mn page, comptes, paiement, loughat. 3mmer l wer9a dyal l commande w Ouael yjawbek b devis 7a9i9i.',
      ar: 'لا أخترع رقما أبدا. السعر يتبع العمل: الصفحات والحسابات والدفع واللغات. املأ ورقة الطلب وسيرد وائل بعرض حقيقي.',
    },
  },
  {
    id: 'duration', action: 'services', next: ['process', 'prepare'],
    words: ['how long', 'how many days', 'how many weeks', 'deadline', 'delivery time', '~deliver*', 'how fast', 'combien de temps', 'delai*', 'quand sera', 'ch7al dyal l we9t', 'ch7al d lwe9t', 'ch7al kayakhod', 'ch7al ghadi yakhod', 'ch7al dyal lwa9t', 'fo9ach yssali', 'yssali', 'imta ykoun wajed', 'ch7al dyal simana*', 'كم من الوقت', 'المده', 'متي ينتهي', 'وقت التسليم'],
    ask: { en: 'How long does it take?', fr: 'Combien de temps faut-il ?', ary: 'Ch7al dyal l we9t khassou?', ar: 'كم يستغرق؟' },
    say: {
      en: 'A few pages go much faster than a shop or an internal platform, and missing texts and photos slow everything down. Put your date on the order sheet and Ouael tells you if it holds.',
      fr: "Quelques pages vont bien plus vite qu'une boutique ou une plateforme interne, et des textes ou photos manquants ralentissent tout. Notez votre date sur le bon et Ouael vous dit si elle tient.",
      ary: 'Chi pages kaykounou sre3 bezaf mn boutique wla plateforme, w ila n9so tsawer w les textes kolchi kayt3ettel. Kteb la date dyalek f l wer9a w Ouael ygoul lik wach momkin.',
      ar: 'صفحات قليلة أسرع بكثير من متجر أو منصة داخلية، وغياب النصوص والصور يؤخر كل شيء. اكتب تاريخك في ورقة الطلب وسيخبرك وائل إن كان ممكنا.',
    },
  },
  {
    id: 'process', action: 'services', next: ['duration', 'prepare', 'maintenance'],
    words: ['process', 'how does it work', 'how do you work', 'how does he work', 'steps', 'what happens after', 'work with you', 'comment ca se passe', 'comment ca marche', 'etapes', 'la suite', 'kifach katkhdmo', 'kifach kaykhdem', 'kifach ghadi', 'les etapes', 'chno mn b3d', 'مراحل', 'كيف يعمل', 'كيف تتم', 'الخطوات'],
    ask: { en: 'How does it work?', fr: 'Comment ça se passe ?', ary: 'Kifach katdouz l khedma?', ar: 'كيف تتم العملية؟' },
    say: {
      en: 'You fill in the sheet, I carry it, Ouael reads it and answers by email with his questions and a quote. Once you agree he builds, and you try each version before it goes online.',
      fr: "Vous remplissez la feuille, je la porte, Ouael la lit et répond par email avec ses questions et un devis. Une fois d'accord, il construit et vous essayez chaque version avant la mise en ligne.",
      ary: 'Kat3mmer l wer9a, ana kanwesselha, Ouael kay9raha w kayjawbek f email b les questions w devis. Melli ttaf9o kaybda ysayeb, w nta katjerreb kol version 9bel ma ttla3 l internet.',
      ar: 'تملأ الورقة، أحملها، يقرؤها وائل ويرد بالبريد بأسئلته وعرضه. بعد الاتفاق يبدأ البناء، وتجرب كل نسخة قبل نشرها.',
    },
  },
  {
    id: 'prepare', action: 'services', next: ['duration', 'domain'],
    words: ['write the texts', 'my own photos', 'own photos', 'les textes', 'mes photos', 'mes propres photos', 'tsawer dyali', 'what do you need from me', 'what should i prepare', 'prepare', 'what information', 'que dois je preparer', 'preparer', 'de quoi avez vous besoin', 'chno khassni nwejjed', 'nwejjed', 'chno khassek mn 3ndi', 'ماذا احضر', 'ماذا تحتاج'],
    ask: { en: 'What should I prepare?', fr: 'Que dois-je préparer ?', ary: 'Chno khassni nwejjed?', ar: 'ماذا أحضر؟' },
    say: {
      en: 'Your logo if you have one, good photos, the text of each page even as a draft, two or three sites you like, and one sentence on what a visitor should do there.',
      fr: "Votre logo si vous en avez un, de bonnes photos, le texte de chaque page même en brouillon, deux ou trois sites que vous aimez, et une phrase sur ce que le visiteur doit y faire.",
      ary: 'L logo ila kan 3ndek, tsawer mezyanin, l ktaba dyal kol page wakha ghir brouillon, 2 wla 3 sites 3ajbinek, w jomla we7da 3la chno bghiti zzayer ydir.',
      ar: 'شعارك إن وجد، وصور جيدة، ونص كل صفحة ولو مسودة، وموقعان أو ثلاثة تعجبك، وجملة واحدة عما تريد أن يفعله الزائر.',
    },
  },
  {
    id: 'payment', action: 'letter', next: ['process', 'price'],
    words: ['how do i pay', 'credit card', 'paypal', 'carte bancaire', 'en plusieurs fois', 'installments', 'payment method*', 'pay in', 'deposit', 'invoice', 'comment payer', 'payer', 'moyen de paiement', 'acompte', 'virement', 'facture', 'kifach nkhelles', 'nkhelles', 'tasbi9', 'كيف ادفع', 'طريقه الدفع', 'تسبيق'],
    say: {
      en: 'Payment terms are between you and Ouael, so I will not guess them. Ask in your letter and they will be in his quote.',
      fr: 'Les conditions de paiement se règlent entre vous et Ouael, je ne les devine pas. Demandez dans votre lettre, elles seront dans son devis.',
      ary: 'Kifach katkhelles, hadi binek w bin Ouael, ma ghadich nkhemmen. Sowlo f l bra w ghadi ykoun kolchi f devis.',
      ar: 'شروط الدفع بينك وبين وائل ولن أخمنها. اسأله في رسالتك وستجدها في عرضه.',
    },
  },
  {
    id: 'hosting', action: 'services', next: ['domain', 'maintenance'],
    words: ['hosting', 'host', 'server for my site', 'hebergement', 'heberger', 'hebergeur', 'istidafa', 'vercel', 'vps', 'استضافه'],
    say: {
      en: 'Hosting is the computer that keeps your site awake day and night. A simple site needs very little; a shop or a platform needs a database too. Ouael ships with Docker and Jenkins, and this museum lives on Vercel.',
      fr: "L'hébergement, c'est l'ordinateur qui garde votre site éveillé jour et nuit. Un site vitrine demande très peu ; une boutique ou une plateforme a aussi besoin d'une base de données. Ouael déploie avec Docker et Jenkins, et ce musée vit sur Vercel.",
      ary: 'L hébergement howa l pc li kaykhelli l site dyalek faye9 lil w nhar. Site simple ma khassou walo; boutique wla plateforme khasshom ta base de données. Ouael kaykhdem b Docker w Jenkins, w had l mout7af saken f Vercel.',
      ar: 'الاستضافة هي الحاسوب الذي يبقي موقعك مستيقظا ليل نهار. الموقع البسيط يحتاج القليل، والمتجر يحتاج قاعدة بيانات أيضا. يعمل وائل بـ Docker و Jenkins، وهذا المتحف يعيش على Vercel.',
    },
  },
  {
    id: 'domain', action: 'services', next: ['hosting', 'seo'],
    words: ['domain*', 'domain name', 'url', '.com', 'nom de domaine', 'domaine', 'smiya dyal site', 'dot com', 'نطاق', 'دومين'],
    say: {
      en: 'The domain is your address, like yourname.com or yourname.ma, rented by the year. Keep it registered in your own name, so it stays yours whoever builds the site.',
      fr: "Le domaine est votre adresse, comme votrenom.com ou votrenom.ma, louée à l'année. Gardez-le à votre propre nom : il reste à vous, quel que soit le développeur.",
      ary: 'Domaine howa l adresse dyalek, b7al smitek.com wla smitek.ma, katkrih b l 3am. Khellih msejjel b smitek nta, bach yb9a dyalek chkoun ma sayeb l site.',
      ar: 'النطاق هو عنوانك، مثل اسمك.com أو اسمك.ma، يستأجر سنويا. اجعله مسجلا باسمك أنت ليبقى ملكك أيا كان المطور.',
    },
  },
  {
    id: 'maintenance', action: 'letter', next: ['hosting', 'security'],
    words: ['maintenance', 'after delivery', 'update my site', 'updates', 'bug*', 'fix my site', 'warranty', 'apres la livraison', 'mises a jour', 'garantie', 'mn b3d ma tssali', 'ila khser', 'tslah', 'nsle7', 'صيانه', 'بعد التسليم', 'تحديث'],
    say: {
      en: 'A site is like a garden: updates, backups and small repairs keep it alive. Say in your letter whether you want Ouael to look after it, and it goes in the quote.',
      fr: "Un site est comme un jardin : mises à jour, sauvegardes et petites réparations le gardent en vie. Dites dans votre lettre si vous voulez qu'Ouael s'en occupe, ce sera dans le devis.",
      ary: 'L site b7al jarda: les mises à jour, sauvegardes w tsla7 sghir homa li kaykhelliwh 7ay. Goul f l bra wach bghiti Ouael ytklef bih, w ykoun f devis.',
      ar: 'الموقع مثل الحديقة: التحديثات والنسخ الاحتياطية والإصلاحات الصغيرة تبقيه حيا. اذكر في رسالتك إن أردت أن يعتني به وائل وسيدخل في العرض.',
    },
  },
  {
    id: 'seo', action: 'services', next: ['prepare', 'languages2'],
    words: ['seo', 'google', 'search engine*', 'appear on', 'ranking', 'referencement', 'premiere page', 'yban f google', 'n ban f google', 'nban', 'ittla3 f google', 'محركات البحث', 'جوجل', 'غوغل'],
    say: {
      en: 'Google likes sites that load fast, read well on a phone and answer real questions. That part can be built in from the first day. Nobody honest can promise you first place.',
      fr: "Google aime les sites rapides, lisibles sur téléphone et qui répondent à de vraies questions. Cette partie se construit dès le premier jour. Personne d'honnête ne vous promettra la première place.",
      ary: 'Google kay7meq 3la les sites li kayt7ello bzerba, m9rouyin f tele, w kayjawbo 3la as2ila 7a9i9iya. Hadchi kaytbna mn nhar l lewel. W ta wa7ed ma9oul ma ghadi yw3dek b l place l lowla.',
      ar: 'يحب Google المواقع السريعة والواضحة على الهاتف والتي تجيب عن أسئلة حقيقية. يبنى ذلك من اليوم الأول، ولا أحد صادق يعدك بالمركز الأول.',
    },
  },
  {
    id: 'redesign', action: 'letter', next: ['process', 'maintenance'],
    words: ['refaire le site', 'refaire un site', 'redo my site', 'my site is old', 'redesign', 'old website', 'existing site', 'existing code', 'take over', 'migrate', 'migration', 'refonte', 'refaire mon site', 'site existant', 'reprendre', 'moderniser', '3ndi site', 'site 9dim', 'n3awed l site', 'njedded', 'اعاده تصميم', 'موقع قديم', 'تجديد'],
    say: {
      en: 'Yes, he takes over existing work: he moved a clinic\'s 70-table system from Laravel to React without starting from zero. Put the link of your site in the letter.',
      fr: "Oui, il reprend l'existant : il a migré le système de 70 tables d'une clinique de Laravel vers React sans repartir de zéro. Mettez le lien de votre site dans la lettre.",
      ary: 'Ah, kayakhod ta les sites 9dam: dowwez système dyal clinique fih 70 table mn Laravel l React bla ma ybda mn zéro. 7et l lien dyal site dyalek f l bra.',
      ar: 'نعم، يتولى المواقع القائمة: نقل نظام عيادة من 70 جدولا من Laravel إلى React دون البدء من الصفر. ضع رابط موقعك في الرسالة.',
    },
  },
  {
    id: 'mobileApp', action: 'services', next: ['project:safevision', 'price'],
    words: ['mobile app*', 'phone app*', '~application', 'application mobile', 'android', 'ios app', 'app store', 'play store', 'une application', 'an app', 'appli', 'tatbi9', 'application dyal tele', 'تطبيق', 'تطبيقات'],
    say: {
      en: 'He has done it: SafeVision AI has a mobile inspection app made with Ionic and Angular. Every website he builds also has to feel right on a phone. Describe your idea on the sheet.',
      fr: "Il l'a déjà fait : SafeVision AI a une application mobile d'inspection en Ionic et Angular. Et chaque site doit aussi être agréable sur téléphone. Décrivez votre idée sur la feuille.",
      ary: 'Deja darha: SafeVision AI 3ndo application mobile dyal l inspection b Ionic w Angular. W ay site kaysaybo khasso ykoun mezyan f tele. Chre7 l fikra dyalek f l wer9a.',
      ar: 'سبق أن فعلها: لدى SafeVision AI تطبيق تفتيش محمول بـ Ionic و Angular. وكل موقع يبنيه يجب أن يكون مريحا على الهاتف. اشرح فكرتك في الورقة.',
    },
  },
  {
    id: 'aiFeatures', action: 'services', next: ['project:safevision', 'robotMind'],
    words: ['ai in my', 'add ai', 'chatbot', 'chat bot', 'robot like you', 'assistant for my', 'automat*', 'intelligence artificielle', 'ajouter une ia', 'bot b7alek', 'robot b7alek', 'chatbot l site', 'روبوت مثلك', 'ذكاء اصطناعي', 'اتمته'],
    say: {
      en: 'A guide like me, documents that read themselves, cameras that count or check: he has built each of those. Tell him which boring task you would like to stop doing.',
      fr: 'Un guide comme moi, des documents qui se lisent tout seuls, des caméras qui comptent ou vérifient : il a construit tout cela. Dites-lui quelle tâche ennuyeuse vous aimeriez arrêter.',
      ary: 'Guide b7ali, documents li kayt9raw bou7dhom, caméras li kay7esbo wla kayra9bo: sayeb kol we7da fihom. Goul lih chmen khedma memella bghiti t7bes.',
      ar: 'مرشد مثلي، ووثائق تقرأ نفسها، وكاميرات تعد أو تراقب: بنى كل ذلك. أخبره أي عمل ممل تريد التخلص منه.',
    },
  },
  {
    id: 'site3d', action: 'services', next: ['built', 'price'],
    words: ['game*', 'jeu video', 'jeux video', 'l3ab', 'lo3ba', 'لعبه', 'العاب', '3d website', 'website in 3d', 'site 3d', 'site en 3d', 'museum like this', 'site like this', 'comme ce musee', 'un site comme ca', 'b7al hada', 'b7al had l mout7af', 'site b7al hada', 'موقع ثلاثي*', 'مثل هذا المتحف'],
    ask: { en: 'Can I have a site like this?', fr: 'Je peux avoir un site comme ça ?', ary: 'Wach n9der ndir site b7al hada?', ar: 'هل يمكنني الحصول على موقع كهذا؟' },
    say: {
      en: 'Yes, a showroom, a gallery, a product you can turn in your hand. It only makes sense when people should look and explore, so tell Ouael what they would come to see.',
      fr: "Oui : un showroom, une galerie, un produit qu'on tourne dans la main. Cela n'a de sens que si les gens doivent regarder et explorer, alors dites à Ouael ce qu'ils viendraient voir.",
      ary: 'Ah: showroom, galerie, wla produit katdewro b yeddek. Kayji mezyan ghir ila kan nass khasshom ychoufo w yktachfo, donc goul l Ouael chno ghadi yjiw ychoufo.',
      ar: 'نعم: معرض، أو صالة عرض، أو منتج تديره بيدك. يفيد حين يكون على الناس أن يشاهدوا ويستكشفوا، فأخبر وائل بما سيأتون لرؤيته.',
    },
  },
  {
    id: 'languages2', action: 'services', next: ['seo', 'prepare'],
    words: ['multilingual', 'several languages', 'two languages', 'arabic website', 'plusieurs langues', 'site en arabe', 'multilingue', 'b l 3arbiya w', 'site b l 3arbiya', 'jouj loughat', 'عده لغات', 'لغتين'],
    say: {
      en: 'Yes: Arabic from right to left, French, English, all on the same site. Say which languages on the order sheet, and who writes the translations.',
      fr: "Oui : arabe de droite à gauche, français, anglais, sur le même site. Précisez les langues sur le bon de commande, et qui écrit les traductions.",
      ary: 'Ah: l 3arbiya mn limen l lisser, français, anglais, kolchi f nefs l site. Kteb ina loughat f l wer9a, w chkoun ghadi yterjem.',
      ar: 'نعم: العربية من اليمين إلى اليسار، والفرنسية والإنجليزية في الموقع نفسه. حدد اللغات في ورقة الطلب ومن سيكتب الترجمة.',
    },
  },
  {
    id: 'security', action: 'services', next: ['maintenance', 'hosting'],
    words: ['secur*', 'hack*', 'safe site', 'ssl', 'https', 'password*', 'gdpr', 'securite', 'pirat*', 'donnees personnelles', 'aman', '7imaya', 'yt7acher', 'hackiw*', 'امان', 'حمايه', 'اختراق'],
    say: {
      en: 'The basics are not optional: encrypted traffic, passwords never stored in clear, rights for each role, backups. Enterprise platforms go further, and one of his projects checks people by voice and fingerprint keys.',
      fr: "La base n'est pas en option : trafic chiffré, mots de passe jamais en clair, droits par rôle, sauvegardes. Les plateformes d'entreprise vont plus loin, et l'un de ses projets identifie les gens par la voix et des clés biométriques.",
      ary: 'L asas machi option: trafic mchiffri, mots de passe 3emmerhom ma kaykouno ban, kol wa7ed b les droits dyalo, w sauvegardes. Les plateformes dyal charikat kaymchiw b3d, w wa7ed mn les projets dyalo kay3ref nass mn sout dyalhom.',
      ar: 'الأساسيات ليست اختيارية: اتصال مشفر، وكلمات سر لا تخزن مكشوفة، وصلاحيات لكل دور، ونسخ احتياطية. وأحد مشاريعه يتعرف على الناس من أصواتهم.',
    },
  },
  {
    id: 'ownership', action: 'letter', next: ['domain', 'maintenance'],
    words: ['who owns', 'own the code', 'own the site', 'will it be mine', 'belong* to me', 'sera a moi', 'a qui appartient', 'proprietaire du site', 'le code source m appartient', 'wach yb9a dyali', 'ykoun dyali', 'dyali ana', 'ملكي', 'ملكيه'],
    say: {
      en: 'Settle it in writing before the work starts: domain and hosting in your name, and who owns the code. Ask Ouael in your letter, so his quote says it in black and white.',
      fr: "Réglez-le par écrit avant de commencer : domaine et hébergement à votre nom, et à qui appartient le code. Demandez-le à Ouael dans votre lettre, pour que le devis le dise noir sur blanc.",
      ary: 'Hadi khassha tkoun mktouba 9bel ma tbda l khedma: domaine w l hébergement b smitek, w l code dyal men. Sowel Ouael f l bra, bach tkoun f devis b l ktaba.',
      ar: 'اتفق على ذلك كتابة قبل بدء العمل: النطاق والاستضافة باسمك، ولمن تعود ملكية الشيفرة. اسأل وائل في رسالتك ليكون ذلك مكتوبا في العرض.',
    },
  },
  {
    id: 'design', action: 'services', next: ['prepare', 'site3d'],
    words: ['logo', 'graphic design', 'web design', 'design', 'figma', 'maquette', 'branding', 'charte graphique', 'couleurs', 'colors', 'logo dyali', 'tesmim', 'شعار', 'تصميم'],
    say: {
      en: 'He designs the screens he builds, and this museum is his taste. A logo is a different craft: if you have none yet, say so on the sheet and he will tell you whether he can help.',
      fr: "Il dessine les écrans qu'il construit, et ce musée est à son goût. Un logo est un autre métier : si vous n'en avez pas, dites-le sur la feuille et il vous dira s'il peut aider.",
      ary: 'Howa li kaydir design dyal les écrans li kaysayeb, w had l mout7af 3la dew9o. L logo khedma khra: ila ma 3ndekch, ktebha f l wer9a w ygoul lik wach y9der y3awnek.',
      ar: 'يصمم الشاشات التي يبنيها، وهذا المتحف على ذوقه. أما الشعار فحرفة أخرى: إن لم يكن لديك شعار فاكتب ذلك في الورقة وسيخبرك إن كان يستطيع المساعدة.',
    },
  },
  {
    id: 'demo', action: 'visit:kyntus-nexus', next: ['projects', 'site3d', 'order'],
    words: ['demo', 'example*', 'sample', 'see something', 'exemple*', 'voir un exemple', 'chi exemple', 'chi mital', 'nchouf chi 7aja', 'مثال', 'نموذج', 'تجربه'],
    say: {
      en: 'You are inside one. For the others, the six films in the cinema show his platforms at work. Tell me your trade and I will point you to the closest.',
      fr: "Vous êtes dedans. Pour le reste, les six films du cinéma montrent ses plateformes au travail. Dites-moi votre métier et je vous montre la plus proche.",
      ary: 'Rak dakhel f wa7ed. L ba9i, 6 dyal les films f l cinema kaywerriw les plateformes dyalo khddamin. Goul liya l 7erfa dyalek w nwerrik l 9rib liha.',
      ar: 'أنت داخل واحد منها. أما الباقي فالأفلام الستة في السينما تعرض منصاته وهي تعمل. أخبرني بمهنتك وسأدلك على أقربها.',
    },
  },
  {
    id: 'trades', weight: 0.7, action: 'services', next: ['price', 'duration', 'prepare'],
    words: ['restaurant', 'resto', 'cafe', 'bakery', 'hotel', 'riad', 'salon', 'barber', 'coiffeur', 'clinic', 'doctor', 'dentist', 'lawyer', 'school website', 'association', 'gym', 'boulangerie', 'cabinet', 'medecin', 'dentiste', 'avocat', 'garage', 'agence', '7ellaq', 'tbib', 'makhbaza', 'محل', 'مطعم', 'عياده', 'مدرسه خاصه', 'مقهى', 'حلاق', 'فندق'],
    say: {
      en: 'For a business people visit, start with a simple site: photos, opening hours, map, a button to call. Go dynamic if they should book, and take the online shop if you sell and deliver.',
      fr: "Pour un lieu où l'on vient, commencez par un site simple : photos, horaires, plan, un bouton pour appeler. Passez au dynamique s'il faut réserver, et à la boutique si vous vendez et livrez.",
      ary: 'L chi blassa kayjiw liha nass, bda b site simple: tsawer, l aw9at, map, w bouton bach y3ayto. Ila khasshom ydiro réservation khoud dynamique, w ila katbi3 w katwessel khoud boutique.',
      ar: 'لمكان يزوره الناس ابدأ بموقع بسيط: صور ومواعيد وخريطة وزر للاتصال. اختر الديناميكي إن كانوا سيحجزون، والمتجر إن كنت تبيع وتوصل.',
    },
  },
  {
    id: 'whySite', action: 'services', next: ['which', 'seo', 'price'],
    words: ['why do i need a website', 'do i need a website', 'is it worth', 'instagram is enough', 'pourquoi un site', 'a quoi sert un site', 'ca vaut le coup', '3lach khassni site', 'chno nrbe7', 'wach darori', 'lach n7taj site', 'لماذا احتاج موقع', 'ما فائده'],
    say: {
      en: 'A page on a social network is a rented stall. A site is your own shop: open at night, found on Google, with your prices, your orders and your customers, whatever the platform decides next year.',
      fr: "Une page sur un réseau social est un stand loué. Un site est votre propre boutique : ouverte la nuit, trouvée sur Google, avec vos prix, vos commandes et vos clients, quoi que décide la plateforme l'an prochain.",
      ary: 'Page f chi réseau social b7al chi firacha mkriya. Site howa l 7anout dyalek: m7loul b lil, kayban f Google, fih l atmina dyalek, les commandes dyalek w clients dyalek, wakha dik l plateforme tbeddel ra2yha 3am jay.',
      ar: 'الصفحة على شبكة اجتماعية كشك مستأجر، أما الموقع فمتجرك أنت: مفتوح ليلا، يظهر في Google، بأسعارك وطلباتك وزبنائك، مهما قررت المنصة في العام القادم.',
    },
  },
  {
    id: 'marketing', action: 'letter', next: ['seo', 'whySite'],
    words: ['reseaux sociaux', 'mes reseaux', 'manage my instagram', 'manage my social', 'social media manager', 'marketing', 'publicite', 'ads', 'google ads', 'community manager', 'ichhar', 'اشهار', 'تسويق'],
    say: {
      en: 'His trade is software: sites, platforms, automation. Running your social pages or adverts is not in my notes, so ask him in a letter. A fast site with a good Google listing already does part of that work.',
      fr: "Son métier, c'est le logiciel : sites, plateformes, automatisation. Gérer vos réseaux ou vos publicités n'est pas dans mes notes, demandez-lui par lettre. Un site rapide et bien référencé fait déjà une partie du travail.",
      ary: 'L 7erfa dyalo hiya l software: sites, plateformes, automatisation. Les réseaux sociaux w l ichhar ma kaynach f l ma3loumat dyali, sowlo f chi bra. Site sri3 w bayen f Google kaydir deja chi 9esm mn dik l khedma.',
      ar: 'مهنته البرمجيات: مواقع ومنصات وأتمتة. إدارة صفحاتك أو إعلاناتك ليست في ملاحظاتي، فاسأله في رسالة. موقع سريع وظاهر في Google يقوم أصلا بجزء من هذا العمل.',
    },
  },
  {
    id: 'speed', action: 'services', next: ['seo', 'hosting', 'price'],
    words: ['my site be fast', 'site be fast', 'site rapide', 'site sera rapide', 'work on mobile', 'works on mobile', 'on phones', 'responsive', 'marche sur mobile', 'sur mobile', 'site f tele', 'site ghadi ykhdem f tele', 'ykhdem f tele', 'site khfif', 'site sri3', 'متجاوب', 'سريع', 'على الهاتف'],
    say: {
      en: 'Look around: a whole 3D museum that opens on a phone and in an ordinary browser. A normal site is far lighter. Say on the sheet which phones and connections your visitors have.',
      fr: "Regardez autour de vous : un musée 3D entier qui s'ouvre sur un téléphone, dans un navigateur ordinaire. Un site normal est bien plus léger. Notez sur la feuille les téléphones et connexions de vos visiteurs.",
      ary: 'Chouf 7walik: mout7af 3D kaml kayt7ell f tele w f navigateur 3adi. Site 3adi khef mennou b bezaf. Kteb f l wer9a ina tilifounat w ina connexion 3nd nass dyalek.',
      ar: 'انظر حولك: متحف ثلاثي الأبعاد كامل يفتح على الهاتف وفي متصفح عادي. الموقع العادي أخف بكثير. اكتب في الورقة نوع هواتف زوارك واتصالهم.',
    },
  },
];
