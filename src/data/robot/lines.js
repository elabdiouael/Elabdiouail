/**
 * What Zelli says by itself, in the visitor's language.
 * `welcome` = the three questions at the entrance; `rooms` is said once, on entering each room
 * (`roomsTouch` where there is no keyboard); `stars` = each lost star found;
 * `journey` counts the exhibits seen so far; `suggestions` = one-tap first questions.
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
      lounge: 'The courtyard lounge. Look at a chair and press E: from there you see the pool.',
      wingA: 'The career wing. A wall of earth, laid year by year. Each niche keeps one object of the journey.',
      wingB: 'The cinema foyer. Five projects here, and the big screen behind the curtain.',
      auditorium: 'Take a seat, then use the arrow keys to change the film.',
    },
    roomsTouch: {
      lounge: 'The courtyard lounge. Look at a chair and tap the button: from there you see the pool.',
      auditorium: 'Take a seat, then change the film with the arrows.',
    },
    stars: {
      first: 'A star! The wind took eight of mine. That makes {n}.',
      next: 'Another star! {n} of eight now.',
      last: 'All eight! And look: my fez is gold.',
    },
    journey: {
      first: 'That was the first piece. {left} more to see.',
      half: 'You have seen half of the museum now.',
      last: 'You have seen everything! Not many visitors can say that.',
    },
    suggestions: ['Who is Ouael?', 'Take me to the best project', 'I want a website', 'What is that wall made of?'],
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
      lounge: 'Le salon du patio. Regardez un fauteuil et appuyez sur E : de là, on voit le bassin.',
      wingA: "L'aile carrière. Un mur de terre, monté année après année. Chaque niche garde un objet du parcours.",
      wingB: 'Le foyer du cinéma. Cinq projets ici, et le grand écran derrière le rideau.',
      auditorium: 'Asseyez-vous, puis changez de film avec les flèches du clavier.',
    },
    roomsTouch: {
      lounge: 'Le salon du patio. Regardez un fauteuil et touchez le bouton : de là, on voit le bassin.',
      auditorium: 'Asseyez-vous, puis changez de film avec les flèches.',
    },
    stars: {
      first: "Une étoile ! Le vent m'en a pris huit. Ça fait {n}.",
      next: 'Encore une étoile ! {n} sur huit.',
      last: 'Les huit ! Et regardez : mon fez est en or.',
    },
    journey: {
      first: "Et voilà la première pièce. Plus que {left}.",
      half: "Vous avez vu la moitié du musée.",
      last: "Vous avez tout vu ! Peu de visiteurs peuvent le dire.",
    },
    suggestions: ['Qui est Ouael ?', 'Emmène-moi au meilleur projet', 'Je veux un site web', 'De quoi est fait ce mur ?'],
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
      lounge: 'Hada salon. Chouf f chi korsi w werrek E: mn temma katchouf l ma f berra.',
      wingA: 'Hna l masira. 7it dyal trab, tbna 3am b 3am. F kol nich kayna 7aja mn tri9.',
      wingB: 'Hada l foyer dyal l cinema. Khamsa d les projets hna, w l écran l kbir mor l khamiya.',
      auditorium: 'Gles, w beddel l film b les flèches dyal l clavier.',
    },
    roomsTouch: {
      lounge: 'Hada salon. Chouf f chi korsi w werrek 3la l bouton: mn temma katchouf l ma f berra.',
      auditorium: 'Gles, w beddel l film b les flèches.',
    },
    stars: {
      first: 'Nejma! Rri7 dda liya tmenya. Hadi raha {n}.',
      next: 'Nejma khra! Daba 3ndek {n} mn tmenya.',
      last: 'B tmenya! W chouf: tarbouch dyali wella dheb.',
    },
    journey: {
      first: 'Hadi l 7aja lewla. B9aw {left}.',
      half: 'Chefti ness dyal l mout7af.',
      last: 'Chefti kolchi! 9lal li kaygoulo hadi.',
    },
    suggestions: ['Chkoun howa Ouael?', 'Ddini l a7san projet', 'Bghit site web', 'Bach mebni had l 7it?'],
  },
};
