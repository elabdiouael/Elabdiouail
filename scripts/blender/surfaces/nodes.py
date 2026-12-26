"""Shader-node helpers: patterns that repeat without a seam, drawn on a square tile seen from above."""
import math

import bpy


class Tile:
    """One material on the tile. Every method returns a node socket; `emit` picks what the camera sees."""

    def __init__(self, name):
        self.mat = bpy.data.materials.new(name)
        self.mat.use_nodes = True
        self.tree = self.mat.node_tree
        self.tree.nodes.clear()
        self.out = self.tree.nodes.new('ShaderNodeEmission')
        end = self.tree.nodes.new('ShaderNodeOutputMaterial')
        self.tree.links.new(self.out.outputs[0], end.inputs[0])
        coords = self.tree.nodes.new('ShaderNodeSeparateXYZ')
        self.tree.links.new(self.tree.nodes.new('ShaderNodeTexCoord').outputs['UV'], coords.inputs[0])
        self.u, self.v = coords.outputs[0], coords.outputs[1]

    def emit(self, socket):
        self.tree.links.new(socket, self.out.inputs['Color'])

    def math(self, op, *args):
        node = self.tree.nodes.new('ShaderNodeMath')
        node.operation = op
        for slot, a in zip(node.inputs, args):
            if isinstance(a, (int, float)):
                slot.default_value = a
            else:
                self.tree.links.new(a, slot)
        return node.outputs[0]

    def add(self, *terms):
        total = terms[0]
        for t in terms[1:]:
            total = self.math('ADD', total, t)
        return total

    def mul(self, a, b):
        return self.math('MULTIPLY', a, b)

    def _torus(self, cells, seed):
        """A square rolled up both ways: (x, y, z, w) of a point on it, `cells` = noise cells per side."""
        ring = []
        for axis, n in zip((self.u, self.v), cells):
            a = self.mul(axis, 2 * math.pi)
            ring += [self.add(self.mul(self.math(f, a), n / (2 * math.pi)), seed * 7.31) for f in ('COSINE', 'SINE')]
        vector = self.tree.nodes.new('ShaderNodeCombineXYZ')
        for i in range(3):
            self.tree.links.new(ring[i], vector.inputs[i])
        return vector.outputs[0], ring[3]

    def noise(self, cells, seed=0, detail=2.0):
        """Smooth noise around 0 (about -0.5..0.5)."""
        node = self.tree.nodes.new('ShaderNodeTexNoise')
        node.noise_dimensions = '4D'
        vector, w = self._torus(cells, seed)
        self.tree.links.new(vector, node.inputs['Vector'])
        self.tree.links.new(w, node.inputs['W'])
        node.inputs['Scale'].default_value = 1.0
        node.inputs['Detail'].default_value = detail
        return self.math('SUBTRACT', node.outputs[0], 0.5)

    def pebbles(self, cells, seed=0):
        """Distance to the nearest stone (0 = its middle)."""
        node = self.tree.nodes.new('ShaderNodeTexVoronoi')
        node.voronoi_dimensions = '4D'
        vector, w = self._torus(cells, seed)
        self.tree.links.new(vector, node.inputs['Vector'])
        self.tree.links.new(w, node.inputs['W'])
        node.inputs['Scale'].default_value = 1.0
        return node.outputs['Distance']

    def steps(self, socket, stops):
        """Flat bands: `stops` = [(start 0..1, (r, g, b) or grey)], the first one at 0. At most 32."""
        node = self.tree.nodes.new('ShaderNodeValToRGB')
        ramp = node.color_ramp
        ramp.interpolation = 'CONSTANT'
        for i, (at, value) in enumerate(stops):
            e = ramp.elements[i] if i < 2 else ramp.elements.new(at)
            e.position = at
            r, g, b = value if isinstance(value, tuple) else (value,) * 3
            e.color = (r, g, b, 1)
        self.tree.links.new(socket, node.inputs[0])
        return node.outputs[0]

    def shade(self, color, factor):
        """Colour × brightness."""
        node = self.tree.nodes.new('ShaderNodeVectorMath')
        node.operation = 'SCALE'
        self.tree.links.new(color, node.inputs[0])
        self.tree.links.new(factor, node.inputs['Scale'])
        return node.outputs[0]

    def blend(self, a, b, factor):
        node = self.tree.nodes.new('ShaderNodeMix')
        node.data_type = 'RGBA'
        self.tree.links.new(factor, node.inputs['Factor'])
        for slot, value in ((6, a), (7, b)):
            if isinstance(value, tuple):
                node.inputs[slot].default_value = (*value, 1)
            else:
                self.tree.links.new(value, node.inputs[slot])
        return node.outputs[2]
