"""2026, Kyntus: the billing engine. A rack at work, gears behind glass, and an endless invoice of 100 000 lines."""
import math
import random

from .kit import BLACK, BRASS, PAPER, STEEL, Look

RACK = Look('#24262b', 0.45, 0.4)
UNIT = Look('#3a3d44', 0.4, 0.7)
HOUSING = Look('#1e3a8a', 0.35)
INK = Look('#3b3f48', 0.8)
LEDS = [Look('#4be08f', glow=2.4), Look('#4be08f', glow=2.4), Look('#5fb0ff', glow=2.2), Look('#ffb347', glow=2.0)]


def gear(k, at, r, teeth, look, turn=0.0):
    """A gear looking to the front."""
    x, y, z = at
    k.cyl(r, 0.016, (x, y, z), look, rot=(90, 0, 0), segments=40, bevel=0.002)
    k.cyl(r * 0.3, 0.024, (x, y + 0.004, z), STEEL, rot=(90, 0, 0), segments=20)
    for i in range(teeth):
        a = math.radians(turn) + 2 * math.pi * i / teeth
        k.box((0.0145, 0.016, 0.016), (x + math.cos(a) * r * 0.985, y - 0.008, z + math.sin(a) * r * 0.985), look, 0.0015, rot=(0, 90 - math.degrees(a), 0))


def rack(k, x):
    w, d, h = 0.3, 0.3, 0.7
    for sx in (-1, 1):
        for sy in (-1, 1):
            k.box((0.02, 0.02, h), (x + sx * (w / 2 - 0.01), sy * (d / 2 - 0.01), 0), RACK, 0.002)
    for z in (0.0, h - 0.02):
        k.box((w, d, 0.02), (x, 0, z), RACK, 0.003)
    k.box((0.006, d - 0.03, h - 0.03), (x - w / 2 + 0.004, 0, 0.015), RACK, 0)
    k.box((w - 0.03, 0.006, h - 0.03), (x, d / 2 - 0.004, 0.015), RACK, 0)
    rnd = random.Random(2)
    for u in range(9):
        z = 0.034 + u * 0.071
        k.box((w - 0.045, d - 0.04, 0.06), (x, 0.0, z), UNIT, 0.003)
        for i in range(8):
            k.box((0.017, 0.004, 0.034), (x - 0.105 + i * 0.0205, -0.131, z + 0.013), BLACK, 0)
        for i in range(3):
            k.box((0.007, 0.004, 0.007), (x + 0.075 + i * 0.016, -0.1315, z + 0.037), rnd.choice(LEDS), 0)
        k.box((0.04, 0.004, 0.004), (x + 0.09, -0.1315, z + 0.018), STEEL, 0)


def build(k):
    rack(k, -0.28)
    # The engine: an open blue housing with its gears in sight.
    x = 0.16
    k.box((0.4, 0.2, 0.02), (x, 0.03, 0.2), HOUSING, 0.004)
    k.box((0.4, 0.2, 0.02), (x, 0.03, 0.44), HOUSING, 0.004)
    k.box((0.4, 0.014, 0.24), (x, 0.123, 0.21), HOUSING, 0.002)
    for s in (-1, 1):
        k.box((0.016, 0.2, 0.24), (x + s * 0.192, 0.03, 0.21), HOUSING, 0.002)
        for dy in (-0.05, 0.11):
            k.cyl(0.011, 0.2, (x + s * 0.17, dy, 0), STEEL, segments=16)
            k.cyl(0.018, 0.008, (x + s * 0.17, dy, 0), BLACK, segments=16)
    gear(k, (x - 0.105, -0.01, 0.322), 0.068, 17, BRASS)
    gear(k, (x + 0.0, -0.01, 0.366), 0.046, 12, STEEL, 13)
    gear(k, (x + 0.006, -0.01, 0.268), 0.042, 11, BRASS, 4)
    k.cyl(0.02, 0.34, (x - 0.17, -0.02, 0.485), BLACK, rot=(0, 90, 0), segments=24)
    k.text('100 000 lines', 0.022, (x - 0.09, -0.0705, 0.45), PAPER)
    # The invoice: over the roller, down the front, and folded on the floor.
    points = [(0.1, 0.462), (0.04, 0.49)] + [(-0.02 - 0.0215 * math.sin(a), 0.485 + 0.0215 * math.cos(a)) for a in (0, 0.5, 1.0, 1.5)]
    points += [(-0.075, 0.42), (-0.092, 0.36), (-0.1, 0.25), (-0.104, 0.14), (-0.112, 0.07), (-0.13, 0.03)]
    front = points[-6:]
    for i in range(7):
        points += [((-0.19 if i % 2 == 0 else -0.105), 0.024 - i * 0.0031)]
    k.ribbon((x + 0.105, points), 0.15, PAPER)
    rnd = random.Random(9)
    for (y0, z0), (y1, z1) in zip(front, front[1:]):
        length = math.hypot(y1 - y0, z1 - z0)
        lean = math.degrees(math.atan2(y0 - y1, z0 - z1))
        for i in range(int(length / 0.0135)):
            t = (i + 0.5) * 0.0135 / length
            y, z = y0 + (y1 - y0) * t - 0.0022, z0 + (z1 - z0) * t
            for dx, w in ((0.068, rnd.uniform(0.03, 0.055)), (0.122, 0.02), (0.158, rnd.uniform(0.012, 0.026))):
                k.box((w, 0.0008, 0.0042), (x + dx, y, z - 0.002), INK, 0, rot=(-lean, 0, 0))
