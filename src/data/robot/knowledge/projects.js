/** The stories behind the six films, in four languages. Facts (year, role, stack, highlights) stay in museumContent.js. */
export const PROJECT_STORIES = {
  'kyntus-nexus': {
    names: ['kyntusos', 'kyntus os', 'nexus', 'billing engine', 'moteur de facturation'],
    next: ['tech:Spring Boot', 'project:k-qualite'],
    say: {
      en: 'KyntusOS starts with a pile: every month, telecom field work arrived as Excel and CSV exports. It swallows more than 100,000 rows a run, checks each one against the contracts, and hands back the billing. It also ranks the pilots.',
      fr: "KyntusOS commence par une pile : chaque mois, la production télécom arrivait en exports Excel et CSV. Il avale plus de 100 000 lignes par passage, vérifie chacune contre les contrats et rend la facturation. Il classe aussi les pilotes.",
      ary: 'KyntusOS bda mn chouha dyal les fichiers: kol chher, l khedma dyal télécom kanet katji f Excel w CSV. Kaybla3 kter mn 100 000 ligne f merra, kaycheckéhom m3a les contrats, w kaykherrej l facturation. W kayrettéb ta les pilotes.',
      ar: 'بدأ KyntusOS من كومة ملفات: كل شهر كانت أعمال الاتصالات تصل في ملفات Excel و CSV. يبتلع أكثر من 100 ألف سطر في المرة، ويراجعها مع العقود، ويخرج الفواتير، ويرتب أداء الـ pilotes أيضا.',
    },
  },
  'k-qualite': {
    names: ['k qualite', 'contratq', 'contrat q'],
    next: ['tech:PostgreSQL', 'project:diagblood'],
    say: {
      en: 'Contracts promise a level of quality; K-Qualité measures it. It applies the penalties and bonuses by itself and shows managers where the money goes, which ended a good number of spreadsheet debates.',
      fr: "Les contrats promettent un niveau de qualité ; K-Qualité le mesure. Il applique seul les pénalités et les bonus et montre à la direction où va l'argent. Fin des débats de tableurs.",
      ary: 'Les contrats kayw3do b niveau dyal qualité; K-Qualité kay9isso. Kay7seb les pénalités w les bonus bou7do w kaywerri l la direction fin kaymchi l flous. Salaw dabzat 3la Excel.',
      ar: 'تعد العقود بمستوى جودة، وK-Qualité يقيسه. يطبق الغرامات والمكافآت تلقائيا ويري الإدارة أين يذهب المال.',
    },
  },
  diagblood: {
    names: ['diagblood', 'diag blood', 'blood donation', 'don de sang', 'blood', 'hopital', 'hospital', 'sbitar', 'dem', 'iot', 'rfid', 'التبرع بالدم'],
    next: ['tech:PostGIS', 'project:safevision'],
    say: {
      en: 'When a hospital needs blood, DiagBlood finds compatible donors on a live map. It also watches the cold chain: each bag reports its temperature by RFID, and the system shouts before one is lost.',
      fr: "Quand un hôpital a besoin de sang, DiagBlood trouve les donneurs compatibles sur une carte en direct. Il surveille aussi la chaîne du froid : chaque poche transmet sa température par RFID, et le système alerte avant la perte.",
      ary: 'Melli chi sbitar kay7taj dem, DiagBlood kayl9a les donneurs compatibles f map direct. W kay7di ta la chaîne du froid: kol poche katsifet l 7arara dyalha b RFID, w système kay3iyet 9bel ma tdi3.',
      ar: 'حين يحتاج مستشفى إلى دم، يجد DiagBlood المتبرعين المناسبين على خريطة حية. ويراقب سلسلة التبريد: كل كيس يرسل حرارته عبر RFID، والنظام ينبه قبل أن يضيع.',
    },
  },
  'voice-governance': {
    names: ['voice governance', 'biometric', 'biometrique', 'voice attendance', 'pointage', 'بصمه الصوت'],
    next: ['tech:Three.js', 'project:safevision'],
    say: {
      en: 'Biometric Voice Governance OS knows people by their voice. You check in by speaking, a WebAuthn key confirms it is you, and a 3D display moves with the sound.',
      fr: "Biometric Voice Governance OS reconnaît les gens à leur voix. On pointe en parlant, une clé WebAuthn confirme l'identité, et un affichage 3D bouge avec le son.",
      ary: 'Biometric Voice Governance OS kay3ref nass mn sout. Katpointi b l hedra, WebAuthn kay2ekked bli nta howa nta, w wa7ed l affichage 3D kayt7erek m3a sout.',
      ar: 'يتعرف Biometric Voice Governance OS على الناس من أصواتهم. تسجل حضورك بالكلام، ويؤكد WebAuthn هويتك، وتتحرك واجهة ثلاثية الأبعاد مع الصوت.',
    },
  },
  safevision: {
    names: ['safevision', 'safe vision', 'helmet*', 'casque*', 'uses ai', 'with ai', 'utilise l ia', 'avec l ia', 'fih l ai', 'ppe', 'chantier*'],
    next: ['tech:YOLOv8', 'mobileApp'],
    say: {
      en: 'SafeVision AI watches work sites and notices a missing helmet or glove in real time. It then reads badges and plates to check the data, and inspectors carry it all in a mobile app.',
      fr: "SafeVision AI surveille les chantiers et remarque en temps réel un casque ou un gant manquant. Il lit ensuite badges et plaques pour vérifier les données, et les inspecteurs ont tout dans une app mobile.",
      ary: 'SafeVision AI kay7di les chantiers w kayban lih direct ila casque wla gant na9es. Mn b3d kay9ra les badges w les plaques bach y2ekked les données, w les inspecteurs 3ndhom kolchi f app dyal tele.',
      ar: 'يراقب SafeVision AI مواقع العمل ويلاحظ فورا خوذة أو قفازا ناقصا. ثم يقرأ البطاقات واللوحات للتحقق من البيانات، وكل ذلك في تطبيق محمول مع المفتشين.',
    },
  },
  'meca-sanaati': {
    names: ['meca', 'sanaati', 'meca travel', 'travel agency', 'agence de voyage', 'lms'],
    next: ['tech:Laravel', 'order'],
    say: {
      en: 'Two platforms from his freelance years. Meca Travel takes a trip from search to booking. Sanaati teaches trades online, and you cannot skip ahead: the next lesson opens once the video is watched.',
      fr: "Deux plateformes de ses années freelance. Meca Travel mène un voyage de la recherche à la réservation. Sanaati enseigne des métiers en ligne, sans tricher : la leçon suivante s'ouvre quand la vidéo est vue.",
      ary: 'Jouj plateformes mn l we9t dyal freelance. Meca Travel kaydowwez l voyage mn l recherche l la réservation. Sanaati kat9erri les métiers online, w ma t9derch tne99ez: ddars l jay kayt7el ghir melli tchouf la vidéo.',
      ar: 'منصتان من سنوات العمل الحر. Meca Travel تنقل الرحلة من البحث إلى الحجز. وSanaati تعلم الحرف عبر الإنترنت دون غش: لا يفتح الدرس التالي إلا بعد مشاهدة الفيديو.',
    },
  },
};
