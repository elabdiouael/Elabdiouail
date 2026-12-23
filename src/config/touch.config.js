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
  /** Radians per CSS px. */
  lookSensitivity: 0.0052,
  /** A touch shorter and stiller than this is a tap. */
  tap: { ms: 260, move: 10 },
};
