"""2023, freelance between Paris, Oujda and anywhere: a travel case with a laptop and seven delivered platforms."""
from math import radians

from mathutils import Euler, Vector

from .kit import BLACK, BRASS, PAPER, STEEL, Look

LEATHER = Look('#7a4a2c', 0.5)
EDGE = Look('#53301c', 0.5)
LINING = Look('#d9c6a3', 0.9)
SEVEN = ['#1e3a8a', '#047857', '#c79a58', '#b6402f', '#4d7bd8', '#e9e1d0', '#2f9e78']


def frame(at, tilt=0):
    """Place and turn of something lying on a surface tilted by `tilt` degrees around x."""
    turn = Euler((radians(tilt), 0, 0)).to_matrix()
    return lambda p: tuple(Vector(at) + turn @ Vector(p))


def shell(k, at, depth, tilt=0):
    """Half a case lying on its back, 0.62 × 0.32, open upward."""
    to = frame(at, tilt)

    def put(size, p, look, bevel=0.003):
        k.box(size, to(p), look, bevel, (tilt, 0, 0))

    put((0.62, 0.32, 0.012), (0, 0, 0), LEATHER, 0.005)
    put((0.59, 0.29, 0.004), (0, 0, 0.012), LINING, 0)
    for s in (-1, 1):
        put((0.62, 0.014, depth), (0, s * 0.153, 0), LEATHER)
        put((0.014, 0.32, depth), (s * 0.303, 0, 0), LEATHER)
        put((0.626, 0.018, 0.006), (0, s * 0.153, depth), EDGE, 0.002)
        put((0.018, 0.324, 0.006), (s * 0.303, 0, depth), EDGE, 0.002)
        for t in (-1, 1):
            put((0.045, 0.045, 0.045), (s * 0.292, t * 0.142, -0.003), BRASS, 0.012)


def build(k):
    x, y, lean = -0.08, -0.06, 82
    shell(k, (x, y, 0.004), 0.12)
    lid = (x, y + 0.271, 0.266)
    shell(k, lid, 0.09, lean)
    # Straps, locks, handle.
    for dx in (-0.2, 0.2):
        k.box((0.034, 0.006, 0.12), (x + dx, y - 0.163, 0.004), EDGE, 0.002)
        k.box((0.04, 0.008, 0.03), (x + dx, y - 0.166, 0.08), BRASS, 0.003)
    k.cable([(x - 0.07, y - 0.164, 0.07), (x - 0.06, y - 0.19, 0.066), (x + 0.06, y - 0.19, 0.066), (x + 0.07, y - 0.164, 0.07)], 0.007, EDGE)
    # Stamps of the places, inside the lid.
    on_lid = frame(lid, lean)
    for dx, up, r, color, name in ((-0.21, 0.07, 0.052, '#1e3a8a', 'PARIS'), (0.05, 0.04, 0.064, '#b6402f', 'OUJDA'), (0.215, 0.075, 0.052, '#047857', 'REMOTE')):
        ink = Look(color, 0.7)
        k.cyl(r, 0.002, on_lid((dx, up, 0.016)), ink, rot=(lean, 0, 0), segments=36)
        k.cyl(r * 0.88, 0.003, on_lid((dx, up, 0.016)), PAPER, rot=(lean, 0, 0), segments=36)
        k.text(name, r * 0.44, on_lid((dx, up, 0.0195)), ink, rot=(lean, 0, 0))
    # The laptop, open and at work.
    y += 0.03
    lx, lz = -0.19, 0.122
    k.box((0.3, 0.2, 0.012), (lx, y - 0.06, lz), STEEL, 0.004)
    k.box((0.26, 0.09, 0.001), (lx, y - 0.03, lz + 0.012), BLACK, 0)
    k.box((0.09, 0.05, 0.0008), (lx, y - 0.115, lz + 0.012), Look('#8f9296', 0.4, 1), 0)
    tilt = 14
    k.box((0.3, 0.007, 0.195), (lx, y + 0.044, lz + 0.01), STEEL, 0.003, rot=(-tilt, 0, 0))
    k.box((0.284, 0.002, 0.176), (lx, y + 0.0395, lz + 0.02), Look('#101a3c', 0.2, glow=0.5), 0, rot=(-tilt, 0, 0))
    for i, (w, dx, dz, c) in enumerate([(0.25, 0, 0.15, '#7da2ff'), (0.07, -0.09, 0.05, '#5fe0b0'), (0.07, 0, 0.05, '#ffd08a'), (0.07, 0.09, 0.05, '#ff9d8a'), (0.25, 0, 0.018, '#c9d6ff')]):
        h = 0.012 if i in (0, 4) else 0.08
        k.box((w, 0.0015, h), (lx + dx, y + 0.0368 + dz * 0.2415, lz + 0.022 + dz * 0.97), Look(c, glow=1.1), 0, rot=(-tilt, 0, 0))
    # Seven platforms, delivered: seven cubes, two of them already out of the case.
    spots = [(0.07, -0.12, 0.018), (0.155, -0.11, 0.018), (0.075, -0.02, 0.018), (0.16, 0.0, 0.018), (0.115, -0.07, 0.093), (0.36, -0.13, 0), (0.42, 0.0, 0)]
    for i, ((px, py, pz), color) in enumerate(zip(spots, SEVEN)):
        k.box((0.072, 0.072, 0.072), (px, y + py, pz), Look(color, 0.35), 0.006, rot=(0, 0, [6, -9, 12, -4, 20, 14, -18][i]))
