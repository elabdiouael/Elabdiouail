/**
 * The eight stars of the seal that Zelli lost: four on the 2D pages, four in the museum. Hidden stars
 * are found once and kept on this device (src/store/useStarStore.js).
 * `mode` = where it hides. 2D: `components/star/LostStar.jsx` with the same id. 3D: `place` [x, y, z] in meters,
 * `reach` = how near the visitor's eye must come, `carpet` = out of reach on foot.
 */
export const LOST_STARS = [
  { id: 'footer', mode: '2d', hint: { en: 'At the very end of the pages, next to the clock in Oujda.', fr: "Tout en bas des pages, près de l'horloge d'Oujda.", ary: 'F lekher dyal les pages, 7da l magana dyal Oujda.' } },
  { id: 'door', mode: '2d', hint: { en: 'Behind one of the three doors. It has to stand open.', fr: "Derrière l'une des trois portes. Il faut qu'elle soit ouverte.", ary: 'Mor wa7ed mn tlata d l biban. Khass l bab ykoun me7loul.' } },
  { id: 'journey', mode: '2d', hint: { en: 'Where the career begins, above the first year.', fr: "Là où le parcours commence, au-dessus de la première année.", ary: 'Fin bdat l masira, fo9 l 3am lwel.' } },
  { id: 'radar', mode: '2d', hint: { en: 'In the heart of the skills radar.', fr: 'Au cœur du radar des compétences.', ary: 'F 9elb l radar dyal les compétences.' } },
  { id: 'nook', mode: '3d', place: [-11.45, 1.75, 4.9], reach: 1.5, hint: { en: 'In the career wing, near the lanterns that throw stars.', fr: "Dans l'aile carrière, près des lanternes qui projettent des étoiles.", ary: 'F jnah l masira, 7da l fwanes li kayrmiw njoum.' } },
  { id: 'patio', mode: '3d', place: [3.35, 1.2, -4.9], reach: 1.45, hint: { en: 'In the courtyard lounge, on the side where the sun comes in.', fr: 'Dans le salon du patio, du côté des grandes vitres.', ary: 'F salon, mn jiht zjaj l kbir.' } },
  { id: 'gate', mode: '3d', carpet: true, place: [0.35, 3.45, 6.4], reach: 1.6, hint: { en: 'High above the entrance. You need wings, or a carpet.', fr: "Très haut au-dessus de l'entrée. Il faut des ailes, ou un tapis.", ary: 'L fo9 bezaf, f doukhla. Khassek jnawe7, wla zerbiya.' } },
  { id: 'sky', mode: '3d', carpet: true, place: [8.75, 3.95, -3.4], reach: 1.6, hint: { en: 'Among the stars on the cinema ceiling.', fr: 'Parmi les étoiles du plafond du cinéma.', ary: 'Wst njoum dyal s9ef l cinema.' } },
];
