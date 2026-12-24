/**
 * The crossing under way, written by the pilot once per frame and read by the gate, the skies, the
 * worlds and Zelli. `from` = the stop it leaves, `done` = distance covered since, `open` = 0..1 how far the
 * gate has gathered, `through` = the last frame is behind you, `hint` = same as open, asked for by a button.
 */
export const crossing = { from: 0, done: 0, open: 0, through: false, hint: 0, upright: false };

/** Pixels where the next world shows through the last frame carry this mark. */
export const THROUGH = 1;
