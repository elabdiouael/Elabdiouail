import { archive } from './archive';
import { bands } from './bands';
import { blood } from './blood';
import { dunes } from './dunes';
import { eye } from './eye';
import { home } from './home';
import { ledger } from './ledger';
import { moon } from './moon';
import { star } from './star';
import { zellige } from './zellige';

/** Every surface a world can have: GLSL defining `void surface(vec3 q, float px, inout Look l)`, q = place on the unit sphere. */
export const SURFACES = { archive, bands, blood, dunes, eye, home, ledger, moon, star, zellige };
