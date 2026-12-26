/**
 * What Zelli says while it leads the way. {name} = where you are going.
 * `start` when it sets off, `wait` when you fall behind (in turn), `back` when it comes to fetch you,
 * `jump` when you skip the walk, `finish` after the last stop, `stop` when you let it go.
 */
export const GUIDE_LINES = {
  en: {
    start: ["Yallah, follow me! {name} is this way.", 'I go first, you follow. To {name}!'],
    wait: ['Come on, catch up!', 'This way, this way! Did you stop for a photo?', "I'm waiting. My battery is patient, I am not!", 'Follow the little stars, they are mine.'],
    back: 'You went another way, so I came to fetch you. Follow me!',
    hand: "Give me your hand. I'll go slowly.",
    jump: 'Hop! No legs needed.',
    finish: 'That was my tour. You know where to find me: right behind you.',
    stop: 'Fine, you lead. I follow.',
  },
  fr: {
    start: ["Yallah, suivez-moi ! {name}, c'est par ici.", 'Je passe devant, vous suivez. Direction : {name} !'],
    wait: ['Allez, rattrapez-moi !', 'Par ici, par ici ! Vous prenez une photo ?', "Je vous attends. Ma batterie est patiente, moi non !", 'Suivez les petites étoiles, elles sont à moi.'],
    back: 'Vous êtes parti ailleurs, alors je suis venu vous chercher. Suivez-moi !',
    hand: 'Donnez-moi la main. Je vais doucement.',
    jump: 'Hop ! Pas besoin de jambes.',
    finish: "Voilà ma visite. Vous savez où me trouver : juste derrière vous.",
    stop: "D'accord, passez devant. Je vous suis.",
  },
  ary: {
    start: ['Yallah tb3ni! {name} mn hna.', 'Ana nesbe9 w nta l7e9. Yallah l {name}!'],
    wait: ['L7e9! Wa aji aji!', 'Mn hna, mn hna! Wach we9efti tsewwer?', 'Kantsennak a sidi. Atay ghadi yebred hhh', 'Tbe3 njoum sghar, rahom dyali.'],
    back: 'Mchiti mn jiha khra, w jit n9elleb 3lik. Tb3ni!',
    hand: '3tini yeddek. Ghadi nemchi b chwiya.',
    jump: 'Hop! Bla ma temchi 3la rejlik.',
    finish: 'Safi, hadi hiya l jawla dyali. Ila 7tajitini, rani morak.',
    stop: 'Wakha, nta sbe9. Ana tab3ek.',
  },
};
