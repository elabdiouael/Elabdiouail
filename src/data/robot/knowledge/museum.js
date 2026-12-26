/** What Zelli knows about the museum itself. Same shape as ouael.js; `touch` replaces `say` where there is no keyboard. */
export const MUSEUM_NOTES = [
  {
    id: 'built', weight: 0.9, action: 'letter', next: ['site3d', 'light3d', 'robotMind'],
    words: ['~this museum', '~this place', 'how was this', 'how was this made', 'how is this made', 'made of', 'built with', 'made with', 'webgl', 'unreal', 'game engine', 'who made this', 'who built this', 'who designed', 'qui a fait ce musee', 'qui a construit', '~ce musee', 'comment est fait', 'fait avec', '~mout7af', '~met7af', '~mat7af', 'bach msayeb', 'bach mkhdoum', '~المتحف', 'كيف صنع'],
    ask: { en: 'How was this museum made?', fr: 'Comment ce musée est-il fait ?', ary: 'Bach msayeb had l mout7af?', ar: 'كيف صنع هذا المتحف؟' },
    say: {
      en: 'It runs inside your browser: Next.js, React and Three.js, with its own light pipeline and collisions. No game engine, nothing to install. Ouael built it, and he built me too.',
      fr: "Il tourne dans votre navigateur : Next.js, React et Three.js, avec son propre rendu de la lumière et ses collisions. Pas de moteur de jeu, rien à installer. Ouael l'a construit, et moi aussi.",
      ary: 'Khddam west navigateur dyalek: Next.js, React w Three.js, b rendu dyal do w collisions dyalo bou7do. Bla moteur dyal jeux, bla ma tinstalli walo. Ouael li bnah, w bnani ta ana.',
      ar: 'يعمل داخل متصفحك: Next.js و React و Three.js، بمحرك إضاءة وتصادم خاص به. لا محرك ألعاب ولا تثبيت. بناه وائل، وبناني أنا أيضا.',
    },
  },
  {
    id: 'light3d', next: ['mood', 'built'],
    words: ['light so real', 'realistic', 'lightmap*', 'ray tracing', 'raytracing', 'global illumination', 'shadows', 'lumiere si', 'realiste', 'ombres', 'do bayn 7a9i9i', 'wa9i3i', 'l idaa', 'الاضاءه', 'واقعي'],
    say: {
      en: 'The light was computed once, slowly, ray by ray, then painted onto the walls. Your computer only has to show it, which is why it looks calm and still runs fast.',
      fr: "La lumière a été calculée une fois, lentement, rayon par rayon, puis peinte sur les murs. Votre ordinateur n'a plus qu'à l'afficher : c'est doux et ça reste rapide.",
      ary: 'Do t7seb merra we7da, b chwiya, rayon b rayon, w mn b3d trsem 3la l 7yout. L pc dyalek ghir kaywerrih, dakchi 3lach zwin w ba9i sri3.',
      ar: 'حسب الضوء مرة واحدة ببطء، شعاعا شعاعا، ثم رسم على الجدران. حاسوبك يعرضه فقط، لذلك يبدو هادئا ويبقى سريعا.',
    },
  },
  {
    id: 'rooms', action: 'do:map', next: ['cinemaRoom', 'lounge', 'tour'],
    words: ['dayi3', 'dayi3a', 'tlaft', 'je suis perdu', 'i am lost', 'room*', 'map', 'what can i see', 'what is there', 'where should i go', 'what to see', 'le plan', 'salle*', 'que voir', 'quoi voir', 'ou aller', 'lost', 'perdu', 'fin nemchi', 'chno kayn hna', 'chno nchouf', 'tleft', 'l kharita', 'byout', 'قاعات', 'خريطه', 'اين اذهب', 'ماذا يوجد'],
    ask: { en: 'What is there to see?', fr: "Qu'y a-t-il à voir ?", ary: 'Chno kayn ma nchouf hna?', ar: 'ماذا يوجد هنا؟' },
    say: {
      en: 'Five rooms. You start in the atrium. North is the courtyard lounge, west the career wing, east the cinema foyer, and behind the curtain the big auditorium.',
      fr: "Cinq salles. Vous commencez dans l'atrium. Au nord, le salon sur cour et son thé ; à l'ouest, l'aile carrière ; à l'est, le foyer du cinéma ; et derrière le rideau, le grand auditorium.",
      ary: '5 dyal les salles. Katbda f l atrium. F chamal salon 3la l courtyard w atay dyalo, f l gherb career wing, f cherq foyer dyal l cinema, w mora rrido l auditorium l kbir.',
      ar: 'خمس قاعات. تبدأ في البهو. شمالا صالون الفناء وشايه، وغربا جناح المسيرة، وشرقا ردهة السينما، وخلف الستار القاعة الكبيرة.',
    },
  },
  {
    id: 'cinemaRoom', action: 'room:cinema', next: ['projects', 'best', 'seat'],
    words: ['cinema', 'movie*', 'film*', 'screen*', 'auditorium', 'theater', 'theatre', 'curtain', 'ecran*', 'rideau', 'sinima', 'cinima', 'rrido', 'chacha', 'سينما', 'شاشه', 'فيلم'],
    ask: { en: 'Where is the cinema?', fr: 'Où est le cinéma ?', ary: 'Fin kayna l cinema?', ar: 'أين السينما؟' },
    say: {
      en: 'East of the entrance hall. Five projects play in the foyer, and behind the red curtain the auditorium has the big screen and reclining chairs.',
      fr: "À l'est du hall d'entrée. Cinq projets passent dans le foyer, et derrière le rideau rouge, l'auditorium a le grand écran et des fauteuils inclinables.",
      ary: 'F cherq dyal doukhla. 5 projets kaydouzo f l foyer, w mora rrido 7mer kayn l auditorium b l écran l kbir w les fauteuils.',
      ar: 'شرق بهو المدخل. خمسة مشاريع تعرض في الردهة، وخلف الستار الأحمر القاعة بشاشتها الكبيرة ومقاعدها المريحة.',
    },
  },
  {
    id: 'lounge', action: 'room:courtyard', next: ['tea', 'garden', 'seat'],
    words: ['lounge', 'courtyard', 'patio', 'sit down', 'relax', 'salon', 'se reposer', 'nerta7', '3yit', 'صالون', 'فناء', 'استراحه'],
    say: {
      en: 'The courtyard lounge is north of the entrance: soft chairs, and behind the glass a small garden with water in it.',
      fr: "Le salon sur cour est au nord de l'entrée : fauteuils moelleux, et derrière la vitre un petit jardin avec son bassin.",
      ary: 'Salon dyal l courtyard f chamal dyal doukhla: korsiyat rtobin, w mora zaj jarda sghira fiha l ma.',
      ar: 'صالون الفناء شمال المدخل: مقاعد وثيرة، وخلف الزجاج حديقة صغيرة فيها ماء.',
    },
  },
  {
    id: 'careerRoom', action: 'room:career', next: ['career', 'cv', 'sculptures'],
    words: ['career wing', 'aile carriere', 'plaques', 'plaque*', 'career room', 'l 7it twil', 'جناح المسيره'],
    say: {
      en: 'The career wing is west of the entrance. The long wall is built of layers of earth, and in each of its seven niches stands the object of one career step. The skills are glass core samples in the middle, and by the door there is a reading corner.',
      fr: "L'aile carrière est à l'ouest. Le grand mur est fait de couches de terre, et chacune des sept niches abrite l'objet d'une étape du parcours. Au milieu, les compétences sont des carottes de verre, et près de la porte il y a un coin lecture.",
      ary: 'Career wing f l gherb. L 7it twil mebni b tabaqat dyal trab, w f kol nich mn sb3a kayna l 7aja dyal wa7ed l mer7ala. F l west les compétences wellaw 3amoud dyal zjaj b tabaqat, w 7da l bab kayn rokn dyal l 9raya.',
      ar: 'جناح المسيرة غرب المدخل. الجدار الطويل مبني من طبقات من التراب، وفي كل كوة من الكوى السبع قطعة ترمز إلى محطة. وفي الوسط أعمدة زجاجية بطبقات للمهارات، وقرب الباب ركن للقراءة.',
    },
  },
  {
    id: 'tour', action: 'do:tour', next: ['rooms', 'best'],
    words: ['see the museum', 'visit the museum', 'voir le musee', 'nchouf l mout7af', 'nchuf l mout7af', 'ntsara f l mout7af', 'dini l mout7af', 'guided tour', 'tour', 'show me around', 'guide me', 'look at first', 'see first', 'where do i start', 'par ou commencer', 'mnin nbda', 'visite guidee', 'faire visiter', 'visiter', 'dewwerni', 'dowwerni', 'dourni', 'dour bia', 'ziyara', 'جوله', 'زياره'],
    ask: { en: 'Show me around', fr: 'Fais-moi visiter', ary: 'Dewwerni f l mout7af', ar: 'خذني في جولة' },
    say: {
      en: 'Follow the guide! The tour goes from the entrance to the career wall, the skills, then every project. You can stop it whenever you like.',
      fr: "Suivez le guide ! La visite va de l'entrée au mur de carrière, aux compétences, puis à chaque projet. Vous pouvez l'arrêter quand vous voulez.",
      ary: 'Tb3 l guide! L jawla katbda mn doukhla, l 7it dyal l parcours, les compétences, w mn b3d kol projet. T9der t7bsha fo9ma bghiti.',
      ar: 'اتبع الدليل! تنطلق الجولة من المدخل إلى جدار المسيرة فالمهارات ثم كل مشروع. يمكنك إيقافها متى شئت.',
    },
  },
  {
    id: 'controls', next: ['slow', 'photo', 'mood'],
    words: ['this button', 'had l bouton', 'les boutons', 'ce bouton', 'control*', 'keys', 'the menu', 'le menu', 'l menu', 'nbeddel l view', 'keyboard', 'how do i move', 'how to move', 'how do i walk', 'shortcuts', 'joystick', 'touches', 'clavier', 'se deplacer', 'bouger', 'commandes clavier', 'marcher', 'courir', 'run', 'njri', 'kifach nt7erek', 'nt7erek', 'kifach nmchi', 'les touches', 'l3eb', 'ازرار', 'اتحرك', 'لوحه المفاتيح'],
    ask: { en: 'How do I move?', fr: 'Comment me déplacer ?', ary: 'Kifach nt7erek?', ar: 'كيف أتحرك؟' },
    say: {
      en: 'Walk with WASD or the arrows, Shift to run, Space to jump, E to open or sit. T is the guided tour, N the map, L the light, P a photo, M the sound, Esc the menu. B frees the mouse to click on things without turning, B again to look around. And R is me.',
      fr: "Marchez avec WASD ou les flèches, Shift pour courir, Espace pour sauter, E pour ouvrir ou s'asseoir. T visite guidée, N plan, L lumière, P photo, M son, Échap menu. B libère la souris pour cliquer sans tourner, encore B pour regarder. Et R, c'est moi.",
      ary: 'Mchi b WASD wla les flèches, Shift bach tjri, Espace bach tne99ez, E bach t7el wla tgles. T jawla, N map, L do, P photo, M sout, Esc menu. B kat7orrer souris bach tcliki bla ma ydour l écran, w B 3awed bach trje3. W R hiya ana.',
      ar: 'امش بـ WASD أو الأسهم، وShift للركض، والمسافة للقفز، وE للفتح أو الجلوس. T للجولة، وN للخريطة، وL للضوء، وP للصورة، وM للصوت، وEsc للقائمة. أما R فهو أنا.',
    },
    touch: {
      en: 'Your left thumb walks with the joystick, your right thumb looks around. Tap an exhibit to open it, a chair to sit. If the view turns too fast, change Look speed in the menu.',
      fr: 'Le pouce gauche marche avec le joystick, le pouce droit regarde autour. Touchez une œuvre pour l\'ouvrir, un fauteuil pour vous asseoir. Si la vue tourne trop vite, réglez Look speed dans le menu.',
      ary: 'Sb3 lisser kaymchi b joystick, w sb3 limen kaydewwer l view. Werrek 3la chi 7aja bach t7ellha, 3la korsi bach tgles. Ila zerbat bezaf, beddel Look speed f l menu.',
      ar: 'الإبهام الأيسر يمشي بعصا التحكم، والأيمن يدير النظر. المس معروضا لتفتحه ومقعدا لتجلس. إن كانت السرعة كبيرة فغيّر Look speed في القائمة.',
    },
  },
  {
    id: 'slow', action: 'do:lite', next: ['controls', 'built'],
    words: ['slow', 'qualite graphique', 'graphic settings', 'lag*', 'fps', 'freez*', 'stutter*', 'graphics', 'laggy', 'lent', 'rame', 'saccade*', 'qualite graphique', 't9il*', 'te9il', 'kaylaggi', 'kay7bes', 'kayt9ete3', 'l pc dyali 3yan', 'بطيء', 'تقطيع', 'جوده'],
    ask: { en: 'It feels slow', fr: "C'est un peu lent", ary: 'Rah t9il 3ndi', ar: 'إنه بطيء' },
    say: {
      en: 'Let me fix that. The museum adjusts itself, but if it still stutters I can switch to Lite, the lightest setting. You can go back in the menu, under Graphics.',
      fr: "Je m'en occupe. Le musée s'adapte tout seul, mais si ça saccade encore, je peux passer en Lite, le réglage le plus léger. Vous reviendrez en arrière dans le menu, sous Graphics.",
      ary: 'Khelliha 3liya. L mout7af kayt9ad bou7do, walakin ila ba9i t9il n9der ndouwzo l Lite, li hiya akhaf we7da. T9der trje3 mn l menu, f Graphics.',
      ar: 'دعني أصلح ذلك. المتحف يضبط نفسه، لكن إن استمر التقطيع يمكنني التحويل إلى Lite، أخف إعداد. ويمكنك العودة من القائمة ضمن Graphics.',
    },
  },
  {
    id: 'mood', action: 'do:mood', next: ['photo', 'garden'],
    words: ['ido2a', 'l ido2a', 'ida2a', 'lighting', 'eclairage', 'eteindre la lumiere', 'change the light', 'the light', '~light', 'night', 'sunset', '~morning', 'dark', '~evening', 'atmosphere', 'lumiere', 'nuit', 'coucher de soleil', 'ambiance', 'lil', 'beddel do', 'bedel do', 'beddel l mood', 'tfi do', 'ch3el do', 'ghroub', 'lghroub', 'ليل', 'ضوء', 'غروب', 'صباح'],
    ask: { en: 'Change the light', fr: 'Change la lumière', ary: 'Beddel do', ar: 'غيّر الإضاءة' },
    say: {
      en: 'The museum knows three hours of the day: morning, golden hour and night. At night the ceiling of the cinema and the lit niches are at their best.',
      fr: 'Le musée connaît trois heures du jour : matin, heure dorée et nuit. La nuit, le plafond du cinéma et les niches éclairées sont à leur avantage.',
      ary: 'L mout7af kay3ref 3 dyal l aw9at: sba7, l ghroub, w lil. F lil s9ef dyal l cinema w les niches mdewwyin kaykouno a7sen.',
      ar: 'يعرف المتحف ثلاث ساعات من اليوم: الصباح، والساعة الذهبية، والليل. ليلا يكون سقف السينما والكوى المضاءة في أجمل حالاتها.',
    },
  },
  {
    id: 'photo', action: 'do:photo', next: ['mood', 'tea'],
    words: ['photo*', 'picture*', 'screenshot', 'selfie', 'camera mode', 'prendre une photo', 'tswira', 'tsawer', 'sewwer*', 'nsewwer', 'صوره', 'تصوير', 'سيلفي'],
    ask: { en: 'Take a photo', fr: 'Prends une photo', ary: 'Nsewro?', ar: 'لنلتقط صورة' },
    say: {
      en: 'Photo mode hides everything but the view and saves a clean picture. Put me in the frame and I will smile. My fez is my good side.',
      fr: 'Le mode photo cache tout sauf la vue et enregistre une image nette. Mettez-moi dans le cadre et je sourirai. Mon tarbouche est mon meilleur profil.',
      ary: 'Mode photo kaykhebbi kolchi mn ghir l view w kaysauvegardi tswira n9iya. Dkhelni f l cadre w ghadi ndha7k. Tarbouch howa l profil dyali zwin.',
      ar: 'وضع التصوير يخفي كل شيء إلا المشهد ويحفظ صورة نقية. ضعني في الإطار وسأبتسم. الطربوش أجمل ما في.',
    },
  },
  {
    id: 'sound', action: 'do:sound', next: ['mood', 'lounge'],
    words: ['sound', 'music', 'hear', 'entends rien', 'ma kansme3', 'audio', 'volume', 'mute', 'musique', 'le son', 'silence', 'sout', 'mousi9a', 'musi9a', 'صوت', 'موسيقى', 'موسيقي'],
    say: {
      en: 'The museum starts quiet, out of politeness. This button turns the ambient sound on or off.',
      fr: "Le musée démarre en silence, par politesse. Ce bouton allume ou coupe l'ambiance sonore.",
      ary: 'L mout7af kaybda sakt, b l adab. Had l bouton kaych3el wla kaytfi sout.',
      ar: 'يبدأ المتحف صامتا من باب اللباقة. هذا الزر يشغل الصوت المحيط أو يوقفه.',
    },
  },
  {
    id: 'seat', action: 'room:courtyard', next: ['tea', 'cinemaRoom'],
    words: ['chair*', 'seat*', 'sit', 'sofa', 'how do i sit', 'fauteuil*', 'chaise*', 'asseoir', 'korsi', 'krasa', 'ngles', 'gles', 'gelsa', 'كرسي', 'مقعد', 'اجلس'],
    say: {
      en: 'Look at a chair, in the lounge or the cinema, and press E (on a phone, tap the button that appears). From the lounge you see the pool, in the cinema you can change the film.',
      fr: 'Regardez un fauteuil, au salon ou au cinéma, et appuyez sur E (sur téléphone, touchez le bouton qui apparaît). Du salon on voit le bassin, au cinéma vous changez de film.',
      ary: 'Chouf f chi korsi, f salon wla f l cinema, w werrek E (f tele, werrek 3la l bouton li kayban). Mn salon katchouf l ma f berra, f l cinema t9der tbeddel l film.',
      ar: 'انظر إلى مقعد في الصالون أو السينما واضغط E (على الهاتف، المس الزر الذي يظهر). من الصالون ترى حوض الماء، وفي السينما تغير الفيلم.',
    },
  },
  {
    id: 'tea', action: 'room:courtyard', next: ['craft', 'garden', 'food'],
    words: ['tea', 'natay', 'mint', 'teapot', 'drink', 'coffee', 'thirsty', 'the a la menthe', 'theiere', 'cafe', 'boire', 'atay', 'ataay', 'berrad', 'na3na3', '9ehwa', 'qahwa', '3tchan', 'شاي', 'اتاي', 'نعناع', 'قهوه', 'عطشان'],
    ask: { en: 'Is there any tea?', fr: 'Y a-t-il du thé ?', ary: 'Kayn chi atay?', ar: 'هل هناك شاي؟' },
    say: {
      en: 'A museum with real objects does not let a robot near them with a hot teapot. Take a chair in the lounge, though: the view of the pool is free.',
      fr: "Un musée plein d'objets ne laisse pas un robot s'en approcher avec une théière brûlante. Mais prenez un fauteuil au salon : la vue sur le bassin est offerte.",
      ary: 'F mout7af fih had l 7wayej, ma kaykhelliwch robot yghewwet b berrad skhoun hhh. Walakin gles f salon: l manzar dyal l ma fabor.',
      ar: 'متحف فيه كل هذه القطع لا يترك روبوتا يقترب منها بإبريق ساخن. لكن اجلس في الصالون، فمنظر الحوض مجاني.',
    },
  },
  {
    id: 'fountain', action: 'room:courtyard', next: ['craft', 'garden', 'tea'],
    words: ['fountain', 'water outside', 'fontaine', 'jet d eau', 'khessa', 'khssa', 'l khassa', 'sou9aya', 'nafora', 'nafoura', 'خصه', 'نافوره', 'سقايه'],
    ask: { en: 'What is that fountain?', fr: "C'est quoi, cette fontaine ?", ary: 'Chno hadik l khessa?', ar: 'ما قصة تلك النافورة؟' },
    say: {
      en: 'A plain stone basin with a bowl on top: the water rises, spills over the edge and starts again. Turn the sound on in the lounge and you will hear it.',
      fr: "Un simple bassin de pierre surmonté d'une vasque : l'eau monte, déborde et recommence. Mettez le son au salon, vous l'entendrez.",
      ary: 'Hadi fontaine dyal 7jer, bsita, w fo9ha tasa: l ma kaytle3, kayfid, w kay3awed mn lewel. Ch3el sout f salon w ghadi tsme3ha.',
      ar: 'حوض بسيط من الحجر تعلوه طاسة: يصعد الماء ويفيض ثم يعيد الكرة. شغل الصوت في الصالون وستسمعه.',
    },
  },
  {
    id: 'stars', next: ['strata', 'tour'],
    words: ['lost stars', 'lost star', 'hidden stars', 'golden star', 'your seal', 'etoiles perdues', 'etoile perdue', 'etoiles cachees', 'njoum li tweddro', 'njoum mkhebbyin', 'nejma', 'njoum', 'النجوم الضائعه', 'نجوم', 'نجمه'],
    ask: { en: 'What are the lost stars?', fr: "C'est quoi, les étoiles perdues ?", ary: 'Chno hiya njoum li tweddro?', ar: 'ما هي النجوم الضائعة؟' },
    say: {
      en: 'I had eight stars and the wind took them all. Four hide on the 2D pages, four in this museum. The hints are in the menu. Find all eight and my fez turns gold.',
      fr: "J'avais huit étoiles et le vent les a toutes emportées. Quatre se cachent dans les pages 2D, quatre dans ce musée. Les indices sont dans le menu. Trouvez les huit et mon fez devient doré.",
      ary: 'Kano 3ndi tmenya d njoum w rri7 ddahom kamlin. Reb3a mkhebbyin f les pages 2D, w reb3a hna. Les indices f l menu. L9ahom b tmenya w tarbouch dyali ywelli dheb.',
      ar: 'كانت لي ثماني نجوم فأخذتها الريح كلها. أربع مختبئة في الصفحات ثنائية الأبعاد وأربع في هذا المتحف. التلميحات في القائمة. جدها كلها فيصبح طربوشي ذهبيا.',
    },
  },
  {
    id: 'cores', action: 'visit:skills', next: ['skills', 'strata'],
    words: ['glass column*', 'glass cylinder*', 'core sample*', 'coloured glass', 'colored glass', 'carotte*', 'colonne* de verre', 'cylindre*', 'verre colore', '3amoud*', '3wamed', 'zjaj mlewwen', 'اعمده زجاجيه', 'اعمده الزجاج'],
    say: {
      en: 'Those are core samples, like the ones geologists drill out of the ground. One column per family of skills, one layer of glass per skill, and the names are printed in front of it.',
      fr: "Ce sont des carottes, comme celles que les géologues tirent du sol. Une colonne par famille de compétences, une couche de verre par compétence, et les noms sont imprimés devant.",
      ary: 'Hadok b7al l 3ayyinat li kayjebdo l géologues mn l ard. Kol 3amoud 3a2ila dyal les compétences, w kol tab9a dyal zjaj compétence wa7da. Smiyat mktoubin 9eddamhom.',
      ar: 'هذه عينات كالتي يستخرجها الجيولوجيون من الأرض. لكل عائلة من المهارات عمود، ولكل مهارة طبقة من الزجاج، والأسماء مكتوبة أمامها.',
    },
  },
  {
    id: 'strata', action: 'room:career', next: ['careerRoom', 'craft'],
    words: ['floor', 'wall*', 'the walls', 'wall made of', 'made of earth', 'layer*', 'strata', 'rammed earth', 'niche*', 'concrete', 'mur*', 'couche*', 'pise', 'beton', 'l 7it', 'l 7yout', '7yout', 'tabaqa*', 'tabi9at', 'trab', 'l ard', 'الجدران', 'جدار', 'طبقات', 'الارضيه'],
    ask: { en: 'What is that wall made of?', fr: 'De quoi est fait ce mur ?', ary: 'Bach mebni had l 7it?', ar: 'مم بني هذا الجدار؟' },
    say: {
      en: 'Rammed earth: one layer pressed on top of the other, like the years of a career. The oldest step stands next to the door, the newest at the far end. Each niche holds one object from that time.',
      fr: "De la terre compactée : une couche pressée sur l'autre, comme les années d'un parcours. L'étape la plus ancienne est près de la porte, la plus récente au fond. Chaque niche garde un objet de cette époque.",
      ary: 'B trab mdkouk: tab9a fo9 tab9a, b7al snin dyal l khedma. L mer7ala l 9dima 7da l bab, w jdida f lekher. F kol nich kayna 7aja mn dak l we9t.',
      ar: 'من تراب مدكوك: طبقة فوق طبقة، كسنوات المسيرة. أقدم محطة قرب الباب وأحدثها في آخر الجدار، وفي كل كوة قطعة من ذلك الزمن.',
    },
  },
  {
    id: 'garden', action: 'room:courtyard', next: ['tea', 'mood'],
    words: ['garden', 'jnan', 'plant*', 'tree*', 'bamboo', 'butterfl*', 'flower*', 'olive', 'jardin', 'papillon*', 'arbre*', 'jarda', 'fertottat', 'fertotta', 'chejra', 'wrid', 'ward', 'حديقه', 'فراش*', 'شجره', 'نبات*'],
    say: {
      en: 'Behind the lounge glass there is a small garden with bamboo and stones, and two or three butterflies if you stay still. I cannot catch them. I have tried.',
      fr: "Derrière la vitre du salon, un petit jardin de bambous et de pierres, et deux ou trois papillons si vous restez tranquille. Je n'arrive pas à les attraper. J'ai essayé.",
      ary: 'Mora zaj dyal salon kayna jarda sghira fiha bamboo w 7jer, w chi fertottat ila b9iti sakt. Ma kan9derch nchedhom. Jerrebt.',
      ar: 'خلف زجاج الصالون حديقة صغيرة من الخيزران والحجر، وبعض الفراشات إن بقيت هادئا. لا أستطيع الإمساك بها، وقد حاولت.',
    },
  },
  {
    id: 'sculptures', action: 'room:career', next: ['craft', 'careerRoom'],
    words: ['sculpture*', 'statue*', 'bust', 'horse', 'vase', 'projector', 'camera', 'object*', 'blender', 'objet*', 'buste', 'cheval', 'timtal', 'tamatil', '3awd', '3ewd', 'تمثال', 'تماثيل', 'حصان'],
    say: {
      en: 'A marble bust, a glazed vessel, a bronze horse, an 8 mm projector and an old video camera: real objects, scanned and shared freely. Everything in the niches of the career wall was modelled in Blender for this museum.',
      fr: 'Un buste en marbre, un vase émaillé, un cheval de bronze, un projecteur 8 mm et une vieille caméra : de vrais objets, scannés et partagés librement. Tout ce qui est dans les niches du mur de carrière a été modelé sous Blender pour ce musée.',
      ary: 'Timtal dyal rkham, vase, 3awd dyal bronze, projecteur 8 mm w caméra 9dima: 7wayej 7a9i9iyin, tscanaw w kaynin fabor. Li f les niches dyal l 7it twil kolchi tsayeb b Blender l had l mout7af.',
      ar: 'تمثال رخامي، وإناء مزجج، وحصان من البرونز، وجهاز عرض 8 مم، وكاميرا قديمة: أشياء حقيقية مسحت ضوئيا وتشارك بحرية. أما قطع كوى جدار المسيرة فصممت في Blender لهذا المتحف.',
    },
  },
  {
    id: 'phone', next: ['controls', 'slow'],
    words: ['on my phone', 'full screen', 'fullscreen', 'focus mode', 'iphone', 'safari', 'sur telephone', 'plein ecran', '~f tele', '~f telephone', 'tilifoun', 'في الهاتف', 'ملء الشاشه'],
    say: {
      en: 'On a phone, hold it sideways. On an iPhone, slide a finger up to hide the browser bars, or add the museum to your home screen and it opens like an app.',
      fr: "Sur téléphone, tenez-le à l'horizontale. Sur iPhone, glissez un doigt vers le haut pour cacher les barres du navigateur, ou ajoutez le musée à l'écran d'accueil : il s'ouvre comme une app.",
      ary: 'F tele, chedd tele b l 3erd. F iPhone, jerr sb3ek l fou9 bach tkhebbi les barres, wla zid l mout7af l l écran d accueil w kayt7el b7al chi app.',
      ar: 'على الهاتف، امسكه بالعرض. على iPhone مرر إصبعك إلى الأعلى لإخفاء أشرطة المتصفح، أو أضف المتحف إلى الشاشة الرئيسية فيفتح كتطبيق.',
    },
  },
  {
    id: 'classic', action: 'do:classic', next: ['projects', 'cv'],
    words: ['2d', 'version 2d', 'classic view', 'classic', 'normal website', 'normal site', 'version simple', 'vue classique', 'site normal', 'site 3adi', 'bla 3d', 'العرض العادي', 'بدون 3d'],
    say: {
      en: 'There is also a flat version of the portfolio, without walls or robots. I take it personally, but here is the door.',
      fr: 'Il existe aussi une version plate du portfolio, sans murs ni robots. Je le prends personnellement, mais voici la porte.',
      ary: 'Kayna ta version 2D dyal l portfolio, bla 7yout w bla robots. Kanakhodha chwiya f 9elbi, walakin hahiya l bab.',
      ar: 'هناك أيضا نسخة مسطحة من المعرض، بلا جدران ولا روبوتات. يحز ذلك في نفسي، لكن هذا هو الباب.',
    },
  },
  {
    id: 'visitHours', next: ['tour', 'tea'],
    words: ['how do i leave', 'leave the museum', 'quitter', 'sortir', 'nkhroj', 'kifach nkhroj', 'opening hours', 'museum open', 'ticket*', 'entrance fee', 'is it free', 'toilet*', 'wc', 'bathroom', 'exit', 'horaires', 'toilettes', 'billet*', 'entree gratuite', 'sortie', 'twalit', 'ch7al dkhla', 'fabor', 'مواعيد', 'تذكره', 'مجاني', 'مرحاض', 'مخرج'],
    say: {
      en: 'Open day and night, free, no queue. There are no toilets: nobody has ever stayed long enough to complain. The exit is the Esc key.',
      fr: "Ouvert jour et nuit, gratuit, sans file. Pas de toilettes : personne n'est encore resté assez longtemps pour s'en plaindre. La sortie, c'est la touche Échap.",
      ary: 'M7loul lil w nhar, fabor, bla saff. Twalit ma kaynach: mazal ma b9a chi wa7ed bezaf bach ychki. L khrouj howa Esc.',
      ar: 'مفتوح ليل نهار، مجاني، بلا طابور. لا مراحيض: لم يمكث أحد بعد ما يكفي ليشتكي. والخروج بزر Esc.',
    },
    touch: {
      en: 'Open day and night, free, no queue. There are no toilets: nobody has ever stayed long enough to complain. The exit is in the menu, top right.',
      fr: "Ouvert jour et nuit, gratuit, sans file. Pas de toilettes : personne n'est encore resté assez longtemps pour s'en plaindre. La sortie est dans le menu, en haut à droite.",
      ary: 'M7loul lil w nhar, fabor, bla saff. Twalit ma kaynach: mazal ma b9a chi wa7ed bezaf bach ychki. L khrouj f l menu, l fou9 3la limen.',
      ar: 'مفتوح ليل نهار، مجاني، بلا طابور. لا مراحيض: لم يمكث أحد بعد ما يكفي ليشتكي. والخروج من القائمة في الأعلى يمينا.',
    },
  },
];
