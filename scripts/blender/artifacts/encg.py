"""2025, on stage at ENCG and Risen Club: the microphone, and the room that listens."""
from .kit import BLACK, BLUE, BRASS, EMERALD, OAK, STEEL, WALNUT, Look

CHROME = Look('#d2d4d6', 0.18, 1.0)
PEOPLE = [Look('#e8dfcd', 0.6), Look('#cdb48c', 0.6), BLUE, EMERALD, Look('#b98a5a', 0.6)]


def build(k):
    # The microphone: a ribbed capsule on a heavy foot.
    x, y = -0.24, -0.02
    k.cyl(0.095, 0.02, (x, y, 0), BLACK, bevel=0.006, segments=40)
    k.cyl(0.05, 0.01, (x, y, 0.02), CHROME, top=0.02, segments=32)
    k.cyl(0.0095, 0.27, (x, y, 0.025), CHROME, segments=20)
    k.cyl(0.018, 0.03, (x, y, 0.28), BLACK, bevel=0.004, segments=20)
    k.rod((x - 0.045, y, 0.33), (x + 0.045, y, 0.33), 0.01, CHROME, 16)
    tilt, z = -14, 0.33
    k.lathe([(0, 0), (0.05, 0.004), (0.066, 0.025), (0.07, 0.07), (0.07, 0.17), (0.062, 0.215), (0.04, 0.245), (0, 0.256)], (x, y + 0.01, z), Look('#2b2d31', 0.7), 40, rot=(tilt, 0, 0))
    from math import cos, radians, sin
    up = lambda h, dy=0.0: (x, y + 0.01 + h * sin(radians(-tilt)) + dy, z + h * cos(radians(tilt)))  # noqa: E731
    for i in range(9):
        h = 0.03 + i * 0.021
        r = 0.0715 if h < 0.18 else 0.0715 - (h - 0.18) * 0.32
        k.lathe([(r - 0.003, -0.0055), (r + 0.004, -0.004), (r + 0.004, 0.004), (r - 0.003, 0.0055)], up(h), CHROME, 40, rot=(tilt, 0, 0))
    k.box((0.016, 0.02, 0.235), up(0.012, -0.071), CHROME, 0.005, rot=(tilt, 0, 0))
    k.box((0.05, 0.006, 0.03), up(0.095, -0.083), BRASS, 0.003, rot=(tilt, 0, 0))
    k.cable([(x, y + 0.02, 0.29), (x + 0.03, y + 0.09, 0.2), (x + 0.02, y + 0.1, 0.03), (x + 0.12, y + 0.12, 0.006), (x + 0.2, y + 0.14, 0.006)], 0.0045, BLACK)
    # The room: rising rows of wooden people, turned toward the microphone.
    for row in range(4):
        w, py, h = 0.5, -0.13 + row * 0.085, 0.022 + row * 0.055
        k.box((w, 0.085, h), (0.2, py, 0), OAK if row % 2 else WALNUT, 0.002)
        for i in range(6 - row % 2):
            px = 0.2 - 0.2 + i * 0.08 + (row % 2) * 0.04
            look = PEOPLE[(i * 3 + row * 2) % 5]
            k.lathe([(0, 0), (0.021, 0), (0.021, 0.006), (0.011, 0.034), (0.0085, 0.046), (0, 0.048)], (px, py, h), look, 20)
            k.ball(0.0145, (px, py, h + 0.058), look, 2)
    # One hand is up: a question.
    k.rod((0.2 + 0.015, 0.04, 0.17), (0.2 + 0.03, 0.035, 0.225), 0.005, PEOPLE[1], 10)
    k.ball(0.0075, (0.2 + 0.031, 0.0345, 0.23), PEOPLE[1], 1)
