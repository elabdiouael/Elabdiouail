/**
 * What Zelli says by itself, in the visitor's language.
 * `welcome` = the three questions at the entrance; `rooms` is said once, on entering each room
 * (`roomsTouch` where there is no keyboard); `tea` while the first glass is poured;
 * `journey` counts the stars of the floor mosaic; `suggestions` = one-tap first questions.
 */
export const LINES = {
  en: {
    greeting: "Salam! I'm Zelli, the guide of this museum. I'll walk with you. Ask me anything you like.",
    first: "Salam! I'm Zelli. Ask me about Ouael, his projects, this museum or a word you don't know. I can also lead you anywhere, take your website order, or carry a letter to him.",
    welcome: {
      ask: "Salam! I'm Zelli, and this is my house. Well, Ouael's. Tell me, where would you like to go?",
      work: 'I need something built',
      career: 'The museum and his career',
      projects: 'His projects',
      alone: 'I will look around alone',
      aloneLine: 'As you like! I float close by. Look at me and call if you get lost.',
    },
    rooms: {
      lounge: 'The courtyard lounge. Look at a chair and press E: I will pour you a mint tea.',
      wingA: 'The career wing. Every plaque on the long wall is a step of the journey.',
      wingB: 'The cinema foyer. Five projects here, and the big screen behind the curtain.',
      auditorium: 'Take a seat, then use the arrow keys to change the film.',
    },
    roomsTouch: {
      lounge: 'The courtyard lounge. Look at a chair and tap the button: I will pour you a mint tea.',
      auditorium: 'Take a seat, then change the film with the arrows.',
    },
    tea: 'Bismillah! A real atay is poured from high up, so that it foams.',
    journey: {
      first: 'Look at the mosaic in the entrance hall: one star just turned gold. {left} to go.',
      half: 'Half of the stars in the mosaic are gold now.',
      last: 'You have seen everything! Every star in the mosaic is gold. Go and walk on it.',
    },
    suggestions: ['Who is Ouael?', 'Take me to the best project', 'I want a website', 'Kayn chi atay?'],
  },
  fr: {
    greeting: "Salam ! Moi c'est Zelli, le guide du musée. Je marche avec vous. Demandez-moi ce que vous voulez.",
    first: "Salam ! Moi c'est Zelli. Demandez-moi tout sur Ouael, ses projets, ce musée ou un mot que vous ne connaissez pas. Je peux aussi vous conduire où vous voulez, prendre votre commande de site ou lui porter une lettre.",
    welcome: {
      ask: "Salam ! Moi c'est Zelli, et ici c'est chez moi. Enfin, chez Ouael. Dites-moi, où voulez-vous aller ?",
      work: "J'ai un projet à lui confier",
      career: 'Le musée et son parcours',
      projects: 'Ses projets',
      alone: 'Je me promène seul',
      aloneLine: "Comme vous voulez ! Je flotte tout près. Regardez-moi et appelez si vous êtes perdu.",
    },
    rooms: {
      lounge: 'Le salon du patio. Regardez un fauteuil et appuyez sur E : je vous sers un thé à la menthe.',
      wingA: "L'aile carrière. Chaque plaque du grand mur est une étape du parcours.",
      wingB: 'Le foyer du cinéma. Cinq projets ici, et le grand écran derrière le rideau.',
      auditorium: 'Asseyez-vous, puis changez de film avec les flèches du clavier.',
    },
    roomsTouch: {
      lounge: 'Le salon du patio. Regardez un fauteuil et touchez le bouton : je vous sers un thé à la menthe.',
      auditorium: 'Asseyez-vous, puis changez de film avec les flèches.',
    },
    tea: 'Bismillah ! Le vrai thé se verse de haut, pour la mousse.',
    journey: {
      first: "Regardez la mosaïque de l'entrée : une étoile vient de passer à l'or. Plus que {left}.",
      half: "La moitié des étoiles de la mosaïque sont en or.",
      last: "Vous avez tout vu ! Toutes les étoiles de la mosaïque sont en or. Allez marcher dessus.",
    },
    suggestions: ['Qui est Ouael ?', 'Emmène-moi au meilleur projet', 'Je veux un site web', 'Kayn chi atay?'],
  },
  ary: {
    greeting: 'Salam! Ana Zelli, l guide dyal l mout7af. Ghadi ntmecha m3ak. Sowelni li bghiti.',
    first: 'Salam! Ana Zelli. Sowelni 3la Ouael, les projets dyalo, l mout7af wla chi kelma ma 3reftihach. N9der ta nddik fin ma bghiti, nakhoud talab dyal site, wla nwessel lih chi bra.',
    welcome: {
      ask: 'Salam! Ana Zelli, w hadi dari. Iwa, dar Ouael hhh. Goul liya, fin baghi temchi?',
      work: 'Baghi khedma mn 3nd Ouael',
      career: 'Nchouf l mout7af w l injazat',
      projects: 'Nchouf les projets',
      alone: 'Ghadi ntmecha bou7di',
      aloneLine: 'Kif bghiti! Ana kantir 7dak. Ila tweddrti, chouf fiya w 3iyet.',
    },
    rooms: {
      lounge: 'Hada salon. Chouf f chi korsi w werrek E: nkhewwi lik kas d atay b ne3na3.',
      wingA: 'Hna l masira. Kol law7a f l 7it twil hiya mer7ala mn tri9.',
      wingB: 'Hada l foyer dyal l cinema. Khamsa d les projets hna, w l écran l kbir mor l khamiya.',
      auditorium: 'Gles, w beddel l film b les flèches dyal l clavier.',
    },
    roomsTouch: {
      lounge: 'Hada salon. Chouf f chi korsi w werrek 3la l bouton: nkhewwi lik kas d atay b ne3na3.',
      auditorium: 'Gles, w beddel l film b les flèches.',
    },
    tea: 'Bismillah! Atay dyal bessa7 kaytkhewwa mn l fo9, bach tkoun fih rezza.',
    journey: {
      first: 'Chouf zellij dyal doukhla: we7da mn njoum wellat dehbiya. B9aw {left}.',
      half: 'Ness dyal njoum f zellij wellaw dehbiyin.',
      last: 'Chefti kolchi! Njoum kamlin dehbiyin. Sir tmecha 3lihom.',
    },
    suggestions: ['Chkoun howa Ouael?', 'Ddini l a7san projet', 'Bghit site web', 'Kayn chi atay?'],
  },
};
