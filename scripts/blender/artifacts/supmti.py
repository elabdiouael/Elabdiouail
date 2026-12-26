"""The engineer's degree: a system drawn as a building, floor above floor around its core, and the cap of the graduate."""
import random

from .kit import BLACK, BLUE, BRASS, EMERALD, PAPER, WALNUT, Look

WHITE = Look('#efeae0', 0.55)
SAND = Look('#d5c19c', 0.6)
TASSEL = Look('#d9a94f', 0.6)


def build(k):
    x = -0.17
    k.box((0.5, 0.36, 0.03), (x, 0, 0), WALNUT, 0.005)
    k.box((0.16, 0.003, 0.014), (x, -0.181, 0.008), BRASS, 0.001)
    rnd = random.Random(8)
    for f in range(4):
        z = 0.05 + f * 0.135
        s = 1 - f * 0.09
        w, d = 0.42 * s, 0.29 * s
        k.box((w, d, 0.01), (x, 0, z), WHITE, 0.002)
        k.box((w + 0.004, d + 0.004, 0.003), (x, 0, z - 0.003), BRASS, 0)
        k.box((0.1, 0.1, 0.125), (x, 0.02, z + 0.01), [BLUE, EMERALD, SAND, BLUE][f], 0.003)
        # Rooms around the core: the modules of each layer.
        for _ in range(9 - f):
            a, b = rnd.uniform(0.022, 0.05), rnd.uniform(0.022, 0.05)
            px, py = rnd.uniform(-w / 2 + 0.035, w / 2 - 0.035), rnd.uniform(-d / 2 + 0.03, d / 2 - 0.03)
            if abs(px) < 0.075 and -0.055 < py < 0.095:
                continue
            k.box((a, b, rnd.uniform(0.02, 0.085)), (x + px, py, z + 0.01), rnd.choice([WHITE, SAND, WHITE, BRASS]), 0.0015)
    for sx in (-1, 1):
        for sy in (-1, 1):
            k.rod((x + sx * 0.13, sy * 0.085, 0.03), (x + sx * 0.13, sy * 0.085, 0.6), 0.0035, BRASS)
            k.ball(0.007, (x + sx * 0.13, sy * 0.085, 0.602), BRASS, 1)
    # The cap, on its stand.
    cx, cy = 0.27, -0.01
    k.cyl(0.085, 0.018, (cx, cy, 0), WALNUT, bevel=0.004)
    k.cyl(0.012, 0.2, (cx, cy, 0.018), BRASS)
    k.lathe([(0.0, 0.2), (0.088, 0.2), (0.094, 0.215), (0.092, 0.29), (0.0, 0.3)], (cx, cy, 0), BLACK, 40)
    k.box((0.27, 0.27, 0.008), (cx, cy, 0.292), BLACK, 0.002, rot=(6, -4, 38))
    k.cyl(0.011, 0.007, (cx, cy, 0.302), TASSEL, bevel=0.002)
    k.cable([(cx, cy, 0.308), (cx - 0.07, cy - 0.07, 0.31), (cx - 0.105, cy - 0.115, 0.296), (cx - 0.11, cy - 0.122, 0.22)], 0.0028, TASSEL)
    k.cyl(0.008, 0.012, (cx - 0.11, cy - 0.122, 0.205), BRASS)
    k.cyl(0.015, 0.075, (cx - 0.11, cy - 0.122, 0.13), TASSEL, top=0.007)
    # The rolled diploma.
    k.cyl(0.022, 0.24, (0.15, -0.135, 0.022), PAPER, rot=(0, 90, 6), bevel=0.003)
    k.cyl(0.0235, 0.022, (0.26, -0.124, 0.022), Look('#b3202a', 0.5), rot=(0, 90, 6))
