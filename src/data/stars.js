/**
 * The eight stars that Zelli lost: four on the 2D pages, four in the museum. Hidden stars
 * are found once and kept on this device (src/store/useStarStore.js).
 * `mode` = where it hides. 2D: `components/star/LostStar.jsx` with the same id. 3D: `place` [x, y, z] in meters,
 * `reach` = how near the visitor's eye must come.
 */
export const LOST_STARS = [
  { id: 'footer', mode: '2d', hint: { en: 'At the very end of the pages, next to the clock in Oujda.', fr: "Tout en bas des pages, près de l'horloge d'Oujda.", ary: 'F lekher dyal les pages, 7da l magana dyal Oujda.' } },
  { id: 'door', mode: '2d', hint: { en: 'Behind one of the three doors. It has to stand open.', fr: "Derrière l'une des trois portes. Il faut qu'elle soit ouverte.", ary: 'Mor wa7ed mn tlata d l biban. Khass l bab ykoun me7loul.' } },
  { id: 'journey', mode: '2d', hint: { en: 'Where the career begins, above the first year.', fr: "Là où le parcours commence, au-dessus de la première année.", ary: 'Fin bdat l masira, fo9 l 3am lwel.' } },
  { id: 'radar', mode: '2d', hint: { en: 'In the heart of the skills radar.', fr: 'Au cœur du radar des compétences.', ary: 'F 9elb l radar dyal les compétences.' } },
  { id: 'nook', mode: '3d', place: [-9.4, 1.55, 7.2], reach: 1.5, hint: { en: 'In the career wing, where people sit down to read.', fr: "Dans l'aile carrière, là où l'on s'assoit pour lire.", ary: 'F jnah l masira, fin kaygelso nass y9raw.' } },
  { id: 'patio', mode: '3d', place: [3.35, 1.2, -4.9], reach: 1.45, hint: { en: 'In the courtyard lounge, on the side where the sun comes in.', fr: 'Dans le salon du patio, du côté des grandes vitres.', ary: 'F salon, mn jiht zjaj l kbir.' } },
  { id: 'gate', mode: '3d', place: [3.4, 1.55, 7.3], reach: 1.4, hint: { en: 'Right behind you when you came in, in the corner.', fr: 'Juste derrière vous quand vous êtes entré, dans le coin.', ary: 'Morak nichan fach dkhelti, f l 9ent.' } },
  { id: 'sky', mode: '3d', place: [11.2, 1.7, -6.2], reach: 1.6, hint: { en: 'In the cinema, on the far side of the front row.', fr: 'Au cinéma, au bout du premier rang.', ary: 'F l cinema, f tarf dyal ssef lewel.' } },
];
