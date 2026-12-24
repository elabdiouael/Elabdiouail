/**
 * What Zelli can do besides talking: the targets of its 'do' and 'room' buttons.
 * `when` tells the AI on the server which wish each one grants; lib/robot/perform.js carries them out.
 * `done` = what it says after a wish that leaves the dialog open.
 */
export const DEEDS = {
  cv: { when: 'the visitor wants to read or download the CV', label: { en: 'Open the CV', fr: 'Ouvrir le CV', ary: '7ell l CV', ar: 'افتح السيرة' }, icon: 'page' },
  tour: { when: 'the visitor wants to be shown around', label: { en: 'Start the tour', fr: 'Lancer la visite', ary: 'Bda l jawla', ar: 'ابدأ الجولة' }, icon: 'walk' },
  map: { when: 'the visitor is lost or asks what there is to see', label: { en: 'Open the map', fr: 'Ouvrir le plan', ary: '7ell l map', ar: 'افتح الخريطة' }, icon: 'map' },
  mood: { when: 'the visitor wants another light: morning, golden hour, night', label: { en: 'Change the light', fr: 'Changer la lumière', ary: 'Beddel do', ar: 'غيّر الإضاءة' }, icon: 'light', done: { en: 'There. Press again for the next hour of the day.', fr: 'Voilà. Appuyez encore pour l\'heure suivante.', ary: 'Hahowa. 3awed werrek l sa3a li mora.', ar: 'تفضل. اضغط مجددا للساعة التالية من اليوم.' } },
  photo: { when: 'the visitor wants a photo or screenshot', label: { en: 'Open photo mode', fr: 'Mode photo', ary: '7ell mode photo', ar: 'وضع التصوير' }, icon: 'camera' },
  sound: { when: 'the visitor wants sound, music or silence', label: { en: 'Turn sound on or off', fr: 'Activer ou couper le son', ary: 'Ch3el wla tfi sout', ar: 'شغّل الصوت أو أوقفه' }, icon: 'sound', done: { en: 'Done. Press again to change your mind.', fr: 'C\'est fait. Appuyez encore pour changer d\'avis.', ary: 'Safi. 3awed werrek ila beddelti ra2yek.', ar: 'تم. اضغط مجددا إن غيرت رأيك.' } },
  lite: { when: 'the museum is slow or stutters', label: { en: 'Switch to Lite', fr: 'Passer en Lite', ary: 'Douwez l Lite', ar: 'حوّل إلى Lite' }, icon: 'feather', done: { en: 'The museum is on Lite now. It should feel lighter under your feet.', fr: 'Le musée est en Lite. Il devrait être plus léger sous vos pieds.', ary: 'L mout7af daba f Lite. Khassek t7ess bih khef.', ar: 'المتحف الآن على Lite. ستشعر أنه أخف.' } },
  classic: { when: 'the visitor prefers a normal, flat website', label: { en: 'Open the 2D portfolio', fr: 'Ouvrir le portfolio 2D', ary: '7ell l portfolio 2D', ar: 'افتح المعرض المسطح' }, icon: 'page' },
};

/** Rooms Zelli can walk the visitor to (teleports of player.config.js). */
export const ROOMS = {
  lobby: { en: 'Go to the entrance', fr: "Aller à l'entrée", ary: 'Yallah l doukhla', ar: 'إلى المدخل' },
  career: { en: 'Go to the career wing', fr: "Aller à l'aile carrière", ary: 'Yallah l career wing', ar: 'إلى جناح المسيرة' },
  courtyard: { en: 'Go to the lounge', fr: 'Aller au salon', ary: 'Yallah l salon', ar: 'إلى الصالون' },
  cinema: { en: 'Go to the cinema', fr: 'Aller au cinéma', ary: 'Yallah l cinema', ar: 'إلى السينما' },
};

/** Labels of the other buttons under an answer. */
export const BUTTONS = {
  letter: { en: 'Write to Ouael', fr: 'Écrire à Ouael', ary: 'Kteb l Ouael', ar: 'اكتب إلى وائل' },
  services: { en: 'Choose a website', fr: 'Choisir un site', ary: 'Khtar site', ar: 'اختر موقعا' },
  order: { en: 'Order: {name}', fr: 'Commander : {name}', ary: 'Commandi: {name}', ar: 'اطلب: {name}' },
  visit: { en: 'See {name}', fr: 'Voir {name}', ary: 'Chouf {name}', ar: 'شاهد {name}' },
  github: { en: 'Open his GitHub', fr: 'Ouvrir son GitHub', ary: '7ell GitHub dyalo', ar: 'افتح GitHub' },
};
