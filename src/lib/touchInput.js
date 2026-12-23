/** What the fingers are doing. Mutable: read inside useFrame, written by TouchControls. */
export const touchMove = { x: 0, y: 0, sprint: false };

export function releaseTouchMove() {
  Object.assign(touchMove, { x: 0, y: 0, sprint: false });
}

let lookHandler = null;

/** The camera listens here. Returns an unsubscribe function. */
export function onLook(handler) {
  lookHandler = handler;
  return () => {
    if (lookHandler === handler) lookHandler = null;
  };
}

/** Turns the visitor's head by radians: `right`, `down`. */
export const lookBy = (right, down) => lookHandler?.(right, down);
