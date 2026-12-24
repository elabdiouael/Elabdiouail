import { MUSEUM_NOTES } from './museum';
import { OUAEL } from './ouael';
import { SELF } from './self';
import { WEBSITES } from './websites';
import { WORLD } from './world';

/** Every subject Zelli can answer without an AI key. To teach it something new, add one object to one of these files. */
export const NOTES = [...OUAEL, ...WEBSITES, ...MUSEUM_NOTES, ...SELF, ...WORLD];
export { PROJECT_STORIES } from './projects';
export { TECH } from './tech';
