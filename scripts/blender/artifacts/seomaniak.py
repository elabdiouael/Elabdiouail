"""2025, teaching machine learning: a neural network cast in brass, one signal running through it."""
from .kit import BRASS, WALNUT, Look

IDLE = Look('#ece6da', 0.3)
WIRE = Look('#a58a62', 0.4, 0.9)
SIGNAL = Look('#5fb0ff', glow=2.0)
LAYERS = [4, 6, 6, 3]
#: The node of each layer the signal goes through.
PATHS = [(1, 2, 4, 1), (1, 4, 2, 1), (2, 2, 2, 1)]


def spot(layer, i):
    n = LAYERS[layer]
    # Each layer stands on an arc, so the object has depth from every side.
    lift = (i - (n - 1) / 2)
    return (-0.33 + layer * 0.22, 0.05 - 0.018 * lift * lift + (0.03 if layer % 2 else -0.02), 0.36 + lift * 0.093)


def build(k):
    k.box((0.86, 0.26, 0.035), (0, 0, 0), WALNUT, 0.006)
    k.box((0.22, 0.004, 0.018), (0, -0.131, 0.009), BRASS, 0.001)
    lit = {(layer, p[layer]) for p in PATHS for layer in range(4)}
    wires = {(layer, p[layer], p[layer + 1]) for p in PATHS for layer in range(3)}
    for layer in range(4):
        x, y, z = spot(layer, 0)
        k.rod((x, 0.02, 0.035), (x, y, z), 0.005, BRASS, 10)
        k.cyl(0.02, 0.008, (x, 0.02, 0.035), BRASS, bevel=0.002, segments=20)
        for i in range(LAYERS[layer]):
            on = (layer, i) in lit
            k.ball(0.024 if on else 0.021, spot(layer, i), SIGNAL if on else IDLE, 3)
            k.lathe([(0.0265, -0.002), (0.0285, 0), (0.0265, 0.002)], spot(layer, i), BRASS, 24, rot=(90, 0, 0))
            if layer < 3:
                for j in range(LAYERS[layer + 1]):
                    hot = (layer, i, j) in wires
                    k.rod(spot(layer, i), spot(layer + 1, j), 0.0028 if hot else 0.0013, SIGNAL if hot else WIRE, 6 if hot else 4)
