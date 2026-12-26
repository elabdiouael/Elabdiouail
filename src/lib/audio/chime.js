import { STARS } from '@/config/stars.config';
import { pluck } from './pluck';

/** Strings plucked for a star that is found; more of them for the last one. */
export const chime = (last) => (last ? STARS.fanfare : STARS.chime).forEach((note, i) => pluck(note, 0.7, i * STARS.chimeStep));
