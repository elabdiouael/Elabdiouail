/** Phone and tablet controls: joystick on the left, look on the right, tap to open. */
export const TOUCH_CONFIG = {
  joystick: {
    /** Travel of the stick in px, and the share of it that does nothing. */
    radius: 54,
    deadZone: 0.12,
    /** Above 1 = finer steps near the middle. */
    curve: 1.35,
    /** Pushed this far, the visitor runs. */
    sprintFrom: 0.97,
  },
  /** Share of the screen width, from the left, where a finger grabs the joystick. */
  moveZone: 0.42,
  /** Radians per CSS px, sideways and up / down. The view turns the way the finger goes. */
  look: { x: 0.0027, y: 0.0021 },
  /** "Look speed" in the menu: multiplies `look`. */
  lookSpeeds: { slow: 0.6, normal: 1, fast: 1.7 },
  /** A touch shorter and stiller than this is a tap. */
  tap: { ms: 260, move: 10 },
  /** Focus mode (the museum alone on the screen) where the browser has no full screen: iPhone. */
  focus: {
    /** Safari's bars count as hidden once the page has this share of the screen height. */
    fullShare: 0.86,
    /** A swipe this long (px) that left the bars there: offer the Home Screen instead. */
    swipe: 80, giveUpMs: 1100,
  },
};
