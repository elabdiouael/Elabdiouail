"""2021, OFPPT: the first real computer. A CRT full of code, its keyboard, and the four books beside it."""
import random

from .kit import BLACK, PAPER, Look

CASE = Look('#d8cdb4', 0.62)
KEY = Look('#ece5d4', 0.6)
SCREEN = Look('#0c1a16', 0.12)
CODE = [Look('#6ff0b0', glow=1.5), Look('#ffd27a', glow=1.4), Look('#8ab8ff', glow=1.5), Look('#6ff0b0', glow=0.8)]
BOOKS = [('PHP', '#46508f', 0.05), ('SQL', '#8a5a2b', 0.042), ('JavaScript', '#d6a93a', 0.055), ('Laravel', '#b6402f', 0.038)]


def build(k):
    x = -0.12
    # The desktop case, with its drives.
    k.box((0.42, 0.34, 0.1), (x, 0.03, 0.006), CASE, 0.006)
    for dx in (-0.17, 0.17):
        k.box((0.05, 0.28, 0.008), (x + dx, 0.03, 0), BLACK, 0)
    for z in (0.03, 0.062):
        k.box((0.13, 0.006, 0.022), (x + 0.12, -0.141, z), KEY, 0.002)
        k.box((0.1, 0.004, 0.003), (x + 0.12, -0.145, z + 0.011), BLACK, 0)
    k.box((0.012, 0.006, 0.006), (x - 0.17, -0.141, 0.05), Look('#4be08f', glow=2.2), 0)
    for i in range(9):
        k.box((0.09, 0.003, 0.003), (x - 0.06, -0.1405, 0.026 + i * 0.007), BLACK, 0)
    # The monitor: a square front, a tapering back, a deep bezel.
    k.cyl(0.1, 0.022, (x, 0.02, 0.106), CASE, top=0.075, bevel=0.004)
    z = 0.128
    k.box((0.4, 0.09, 0.34), (x, -0.08, z), CASE, 0.012)
    k.box((0.37, 0.2, 0.31), (x, 0.065, z + 0.015), CASE, 0.01, taper=(0.66, 0.7))
    k.box((0.33, 0.008, 0.26), (x, -0.124, z + 0.05), Look('#b9ad93', 0.6), 0.004)
    k.box((0.302, 0.006, 0.232), (x, -0.1275, z + 0.064), SCREEN, 0.002)
    k.box((0.01, 0.006, 0.006), (x + 0.15, -0.126, z + 0.022), Look('#ffb347', glow=2), 0)
    rnd = random.Random(3)
    for row in range(13):
        at = x - 0.132 + rnd.choice([0, 0.018, 0.018, 0.036])
        for _ in range(rnd.randint(1, 4)):
            w = rnd.uniform(0.02, 0.07)
            if at + w > x + 0.135:
                break
            k.box((w, 0.0015, 0.0065), (at + w / 2, -0.131, z + 0.275 - row * 0.0162), rnd.choice(CODE), 0)
            at += w + 0.009
    # Keyboard.
    k.box((0.4, 0.13, 0.016), (x, -0.185 - 0.02, 0.002), CASE, 0.004, rot=(4, 0, 0))
    for r in range(5):
        for c in range(15):
            if r == 4 and 3 < c < 10:
                continue
            k.box((0.0205, 0.0185, 0.009), (x - 0.171 + c * 0.0245, -0.159 - r * 0.0225, 0.0195 - r * 0.0016), KEY, 0.0015)
    k.box((0.143, 0.0185, 0.009), (x + 0.0, -0.249, 0.0131), KEY, 0.0015)
    # Four course books, spines to the front.
    at = 0.0
    for i, (name, color, h) in enumerate(BOOKS):
        dx = 0.31 + [0, 0.012, -0.01, 0.006][i]
        look = Look(color, 0.55)
        k.box((0.25, 0.18, h - 0.006), (dx, 0.004, at + 0.003), PAPER, 0)
        for z0 in (at, at + h - 0.004):
            k.box((0.26, 0.19, 0.004), (dx, 0, z0), look, 0.001)
        k.box((0.26, 0.008, h), (dx, -0.095, at), look, 0.002)
        k.text(name, h * 0.6, (dx, -0.0995, at + h / 2), PAPER)
        at += h
