"""2024, the internship: a board full of cards on the move, a badge, and the mug that kept it going."""
import random

from .kit import BLACK, PAPER, STEEL, Look

BOARD = Look('#f3f1ec', 0.25)
CARDS = ['#f2c14e', '#7fb2f0', '#8fd3a8', '#f19a83', '#d9c3f0']
INK = Look('#2a2d33', 0.6)
COLUMNS = [('To do', 5), ('Doing', 3), ('Done', 7)]


def build(k):
    x, y, tilt = -0.1, 0.06, -8
    from math import radians, tan
    lean = tan(radians(8))
    k.box((0.7, 0.016, 0.47), (x, y, 0.09), BOARD, 0.003, rot=(tilt, 0, 0))
    at = lambda dx, z, out=0.0: (x + dx, y - 0.0095 + (z - 0.09) * lean - out, z)  # noqa: E731
    for z in (0.084, 0.55):
        k.box((0.72, 0.024, 0.014), at(0, z, -0.009), STEEL, 0.003, rot=(tilt, 0, 0))
    for dx in (-0.355, 0.355):
        k.box((0.014, 0.024, 0.47), at(dx, 0.09, -0.009), STEEL, 0.003, rot=(tilt, 0, 0))
        k.rod((x + dx * 0.8, y + 0.01, 0.12), (x + dx * 0.8, y - 0.1, 0.006), 0.007, STEEL)
        k.rod((x + dx * 0.8, y + 0.06, 0.4), (x + dx * 0.8, y + 0.16, 0.006), 0.007, STEEL)
    rnd = random.Random(5)
    for c, (name, cards) in enumerate(COLUMNS):
        cx = -0.23 + c * 0.23
        k.text(name, 0.034, at(cx, 0.517, 0.0005), INK, rot=(90 + tilt, 0, 0))
        k.box((0.19, 0.001, 0.003), at(cx, 0.492), INK, 0, rot=(tilt, 0, 0))
        if c:
            k.box((0.002, 0.001, 0.41), at(cx - 0.115, 0.11), Look('#a9adb3', 0.5), 0, rot=(tilt, 0, 0))
        for i in range(cards):
            px, z = cx - 0.05 + (i % 2) * 0.1 + rnd.uniform(-0.006, 0.006), 0.4 - (i // 2) * 0.092
            turn = rnd.uniform(-4, 4)
            k.box((0.082, 0.0016, 0.076), at(px, z, 0.0008), Look(rnd.choice(CARDS), 0.75), 0, rot=(tilt, turn, 0))
            for line in range(3):
                k.box((0.055 - 0.014 * (line == 2), 0.0008, 0.004), at(px - 0.007 * (line == 2), z + 0.052 - line * 0.014, 0.0022), INK, 0, rot=(tilt, turn, 0))
            k.cyl(0.0065, 0.005, at(px, z + 0.066, 0.001), Look('#b3202a' if i % 2 else '#1e3a8a', 0.3), rot=(90 + tilt, 0, 0), segments=14)
    # One card in the air between two columns: the one being moved.
    k.box((0.082, 0.0018, 0.076), (x + 0.11, y - 0.09, 0.25), Look('#8fd3a8', 0.75), 0, rot=(tilt, 12, 14))
    k.rod((x + 0.11, y - 0.088, 0.286), at(0.12, 0.32), 0.0012, STEEL)
    # The badge on its cord.
    k.box((0.09, 0.13, 0.004), (0.385, -0.1, 0.002), PAPER, 0.002, rot=(0, 0, 12))
    k.box((0.09, 0.034, 0.005), (0.3767, -0.0535, 0.0022), Look('#1e3a8a', 0.4), 0.002, rot=(0, 0, 12))
    k.text('INTERN', 0.017, (0.3767, -0.0535, 0.0078), PAPER, rot=(0, 0, 12))
    k.box((0.034, 0.038, 0.005), (0.372, -0.1, 0.0022), Look('#c9a27c', 0.6), 0.001, rot=(0, 0, 12))
    k.cable([(0.371, -0.036, 0.006), (0.33, 0.04, 0.006), (0.4, 0.13, 0.006), (0.47, 0.05, 0.006), (0.374, -0.034, 0.008)], 0.004, Look('#1e3a8a', 0.6))
    # The mug, and coffee in it.
    mx, my = 0.36, 0.09
    k.lathe([(0, 0), (0.036, 0), (0.041, 0.006), (0.042, 0.092), (0.039, 0.094), (0.037, 0.088), (0.036, 0.01), (0, 0.01)], (mx, my, 0), Look('#efe9dc', 0.25), 36)
    k.cyl(0.0365, 0.002, (mx, my, 0.076), Look('#3a2115', 0.15))
    k.cable([(mx + 0.04, my - 0.004, 0.075), (mx + 0.068, my - 0.008, 0.066), (mx + 0.066, my - 0.008, 0.032), (mx + 0.04, my - 0.004, 0.024)], 0.0055, Look('#efe9dc', 0.25))
