"""The wall finishes of the museum. Each returns (tile, sockets) with sockets = color, height (meters × 1000), rough."""
import random

from .nodes import Tile


def _srgb(hex_color):
    c = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


def _bands(count, spread, seed):
    """Starts of `count` bands of uneven height, filling 0..1."""
    rnd = random.Random(seed)
    sizes = [rnd.uniform(1 - spread, 1 + spread) for _ in range(count)]
    total = sum(sizes)
    starts, at = [], 0.0
    for s in sizes:
        starts.append(at)
        at += s / total
    return starts, rnd


EARTH = ['#c4ab8e', '#b7987b', '#cebb9f', '#bda387', '#ac8f74', '#c9b496', '#bfa082', '#d2c2aa', '#b89e82', '#c6ae92', '#b0957a', '#cfbda2']


def strata_earth():
    """Rammed earth: uneven layers pressed on top of each other, with gravel, crumbs and drag marks. 4 m tile."""
    t = Tile('strata_earth')
    starts, rnd = _bands(23, 0.62, 4)
    crumbs = t.noise((260, 200), 9, 3)
    swing = t.add(t.mul(t.noise((3, 2), 1), 0.022), t.mul(t.noise((13, 6), 2, 3), 0.012), t.mul(t.noise((70, 30), 3, 3), 0.005), t.mul(crumbs, 0.006))
    at = t.math('FRACT', t.add(t.v, swing, 1.0))
    colors = [EARTH[(i * 5 + i // 12) % 12] for i in range(len(starts))]
    layer = t.steps(at, [(s, _srgb(c)) for s, c in zip(starts, colors)])
    depth = t.steps(at, [(s, rnd.random()) for s in starts])
    coarse = t.steps(at, [(s, rnd.choice([0.35, 0.7, 1.0])) for s in starts])
    grain = t.noise((520, 520), 5, 2)
    clouds = t.noise((8, 15), 6, 5)
    drag = t.noise((22, 190), 7, 4)
    stones = t.math('LESS_THAN', t.add(t.pebbles((130, 130), 8), t.mul(crumbs, 0.22)), 0.33)
    gravel = t.mul(stones, coarse)
    lost = t.math('GREATER_THAN', t.add(clouds, t.mul(crumbs, 0.8)), 0.24)  # where the face has crumbled
    tone = t.add(1.0, t.mul(grain, 0.7), t.mul(crumbs, 0.55), t.mul(clouds, 0.7), t.mul(drag, 0.5), t.mul(lost, -0.08))
    color = t.blend(t.shade(layer, tone), _srgb('#94816b'), t.mul(gravel, 0.5))
    height = t.add(t.mul(depth, 8.0), t.mul(grain, 1.8), t.mul(crumbs, 4.0), t.mul(drag, 3.0), t.mul(clouds, 5.0), t.mul(gravel, 1.6), t.mul(lost, -2.0))
    rough = t.add(0.92, t.mul(grain, 0.2), t.mul(gravel, -0.15))
    return t, {'color': color, 'height': height, 'rough': rough}


def board_concrete():
    """Concrete cast against sawn boards: grain, uneven planks, a fin at every joint. 2.4 m tile, 16 boards."""
    t = Tile('board_concrete')
    rnd = random.Random(11)
    rows = 16
    starts = [i / rows for i in range(rows)]
    at = t.math('FRACT', t.add(t.v, t.mul(t.noise((5, 40), 1), 0.0012), 1.0))
    tone = t.steps(at, [(s, rnd.uniform(0.86, 1.08) / 1.2) for s in starts])
    depth = t.steps(at, [(s, rnd.random()) for s in starts])
    inside = t.math('PINGPONG', t.mul(at, rows), 0.5)
    fin = t.math('SUBTRACT', 1.0, t.math('MINIMUM', t.mul(inside, 26.0), 1.0))
    fibre = t.noise((14, 420), 3, 4)
    clouds = t.noise((5, 7), 4, 5)
    pores = t.math('LESS_THAN', t.pebbles((70, 70), 5), 0.13)
    # The ties that held the boards leave a round hole every 1.2 m.
    du, dv = (t.math('SUBTRACT', t.math('FRACT', t.mul(axis, 2.0)), 0.52) for axis in (t.u, t.v))
    tie = t.math('SQRT', t.add(t.mul(du, du), t.mul(dv, dv)))
    hole = t.math('LESS_THAN', tie, 0.0125)
    ring = t.math('LESS_THAN', tie, 0.0165)
    base = t.blend(_srgb('#c9bfae'), _srgb('#b3a794'), t.add(0.5, clouds))
    shade = t.add(t.mul(tone, 1.2), t.mul(fibre, 0.3), t.mul(clouds, 0.4), t.mul(fin, -0.12), t.mul(pores, -0.22), t.mul(ring, -0.06), t.mul(hole, -0.42))
    height = t.add(t.mul(depth, 2.2), t.mul(fibre, 1.5), t.mul(fin, 1.6), t.mul(pores, -2.0), t.mul(ring, -1.5), t.mul(hole, -14.0))
    rough = t.add(0.84, t.mul(fibre, 0.2), t.mul(clouds, 0.1))
    return t, {'color': t.shade(base, shade), 'height': height, 'rough': rough}


def combed_plaster():
    """White plaster combed by hand in long level strokes, one day's work above the other. 2.4 m tile."""
    t = Tile('combed_plaster')
    starts, rnd = _bands(5, 0.35, 7)
    at = t.math('FRACT', t.add(t.v, t.mul(t.noise((3, 3), 1), 0.012), 1.0))
    day = t.steps(at, [(s, rnd.random()) for s in starts])
    path = t.add(t.v, t.mul(t.noise((4, 5), 2, 3), 0.010))
    teeth = t.math('SINE', t.mul(path, 2 * 3.14159265 * 170))
    press = t.add(0.62, t.noise((9, 12), 3, 3))
    drag = t.noise((10, 300), 4, 3)
    height = t.add(t.mul(t.mul(teeth, press), 0.55), t.mul(day, 1.6), t.mul(drag, 0.9))
    color = t.shade(t.steps(at, [(0, (0.8, 0.77, 0.72)), (0.5, (0.8, 0.77, 0.72))]), t.add(1.0, t.mul(drag, 0.12), t.mul(day, 0.03)))
    return t, {'color': color, 'height': height, 'rough': t.add(0.9, t.mul(drag, 0.1))}


#: name → (builder, meters per tile, pixels, relief of the normal map)
FINISHES = {
    'strata_earth': (strata_earth, 4.0, 2048, 1.0),
    'board_concrete': (board_concrete, 2.4, 2048, 1.0),
    'combed_plaster': (combed_plaster, 2.4, 1024, 1.0),
}
