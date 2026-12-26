"""
A small modelling kit. Every part joins one mesh, and carries its own look in the vertices:
  Color = colour (linear), UV = (roughness, metalness; above 1 = a light of strength v - 1).
So a whole object, and later all of them together, is one draw call without a single texture.
Meters, Z up, the front of an object looks toward -Y, its foot stands on z = 0.
"""
import math

import bpy
import bmesh  # after bpy, which brings it
from mathutils import Euler, Matrix, Vector


def linear(hex_color):
    c = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


class Look:
    """How a part looks: colour, roughness, metalness, light."""

    def __init__(self, color, rough=0.6, metal=0.0, glow=0.0):
        self.color, self.rough, self.metal, self.glow = linear(color), rough, metal, glow


BRASS = Look('#c79a58', 0.28, 1.0)
STEEL = Look('#b9bcc0', 0.32, 1.0)
BLACK = Look('#1b1c1f', 0.5)
PAPER = Look('#f4efe4', 0.85)
WALNUT = Look('#6b452b', 0.5)
OAK = Look('#b98a5a', 0.55)
BLUE = Look('#1e3a8a', 0.4)
EMERALD = Look('#047857', 0.4)


class Kit:
    def __init__(self, name):
        self.name = name
        self.bm = bmesh.new()
        self.color = self.bm.verts.layers.float_color.new('Color')
        self.uv = self.bm.loops.layers.uv.new('UVMap')

    def _place(self, part, look, at=(0, 0, 0), rot=(0, 0, 0)):
        """Paints a finished part and joins it in."""
        part.transform(Matrix.Translation(at) @ Euler([math.radians(a) for a in rot]).to_matrix().to_4x4())
        color = part.verts.layers.float_color.get('Color') or part.verts.layers.float_color.new('Color')
        for v in part.verts:
            v[color] = (*look.color, 1)
        uv = part.loops.layers.uv.get('UVMap') or part.loops.layers.uv.new('UVMap')
        for f in part.faces:
            for loop in f.loops:
                loop[uv].uv = (look.rough, 1 + look.glow if look.glow else look.metal)
        mesh = bpy.data.meshes.new('part')
        part.to_mesh(mesh)
        part.free()
        self.bm.from_mesh(mesh)
        bpy.data.meshes.remove(mesh)

    def box(self, size, at, look, bevel=0.003, rot=(0, 0, 0), taper=None):
        """`at` = middle of its foot. `taper` = (x, y) scale of its back (y+) face."""
        w, d, h = size
        part = bmesh.new()
        bmesh.ops.create_cube(part, size=1)
        for v in part.verts:
            if taper and v.co.y > 0:
                v.co.x *= taper[0]
                v.co.z *= taper[1]
            v.co = Vector((v.co.x * w, v.co.y * d, v.co.z * h + h / 2))
        if bevel:
            bmesh.ops.bevel(part, geom=part.edges[:], offset=min(bevel, min(size) * 0.45), segments=2 if bevel > 0.004 else 1, affect='EDGES', profile=0.5)
        self._place(part, look, at, rot)

    def cyl(self, r, h, at, look, top=None, segments=28, rot=(0, 0, 0), bevel=0.0):
        """`at` = middle of its foot, `top` = radius of the upper end."""
        t = r if top is None else top
        b = min(bevel, h * 0.4, r * 0.4, t * 0.4) if bevel else 0
        profile = [(0, 0), (r - b, 0), (r, b), (t, h - b), (t - b, h), (0, h)] if b else [(0, 0), (r, 0), (t, h), (0, h)]
        self.lathe(profile, at, look, segments, rot)

    def lathe(self, profile, at, look, segments=32, rot=(0, 0, 0)):
        """Turns [(radius, height)…] around the upright axis."""
        part = bmesh.new()
        rings = []
        for r, z in profile:
            if r < 1e-6:
                rings.append([part.verts.new((0, 0, z))])
            else:
                rings.append([part.verts.new((r * math.cos(a), r * math.sin(a), z)) for a in (2 * math.pi * i / segments for i in range(segments))])
        for lo, hi in zip(rings, rings[1:]):
            for i in range(segments):
                quad = [lo[i % len(lo)], lo[(i + 1) % len(lo)], hi[(i + 1) % len(hi)], hi[i % len(hi)]]
                corners = list(dict.fromkeys(quad))
                if len(corners) > 2:
                    part.faces.new(corners)
        self._place(part, look, at, rot)

    def ball(self, r, at, look, detail=2):
        part = bmesh.new()
        bmesh.ops.create_icosphere(part, subdivisions=detail, radius=r)
        self._place(part, look, at)

    def rod(self, a, b, r, look, segments=8):
        """A straight rod from a to b."""
        a, b = Vector(a), Vector(b)
        part = bmesh.new()
        bmesh.ops.create_cone(part, cap_ends=True, segments=segments, radius1=r, radius2=r, depth=(b - a).length)
        part.transform(Matrix.Translation((a + b) / 2) @ (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4())
        self._place(part, look)

    def cable(self, points, r, look, segments=6):
        """A soft cable through the points."""
        curve = bpy.data.curves.new('cable', 'CURVE')
        curve.dimensions, curve.bevel_depth, curve.bevel_resolution, curve.resolution_u = '3D', r, max(1, segments // 4), 5
        spline = curve.splines.new('BEZIER')
        spline.bezier_points.add(len(points) - 1)
        for p, co in zip(spline.bezier_points, points):
            p.co, p.handle_left_type, p.handle_right_type = co, 'AUTO', 'AUTO'
        self._from_curve(curve, look)

    def ribbon(self, path, width, look, thick=0.0012):
        """A strip of paper `width` wide (along x), following [(y, z)…]; `at x` is its middle."""
        x, points = path
        part = bmesh.new()
        rows = [[part.verts.new((x + s * width / 2, y, z)) for s in (-1, 1)] for y, z in points]
        for a, b in zip(rows, rows[1:]):
            part.faces.new((a[0], a[1], b[1], b[0]))
        bmesh.ops.solidify(part, geom=part.faces[:], thickness=thick)
        bmesh.ops.recalc_face_normals(part, faces=part.faces[:])
        self._place(part, look)

    def text(self, words, size, at, look, rot=(90, 0, 0), depth=0.0008, align='CENTER'):
        """Raised letters, standing up and looking to the front by default."""
        curve = bpy.data.curves.new('text', 'FONT')
        curve.body, curve.size, curve.extrude, curve.resolution_u = words, size, depth, 2
        curve.align_x, curve.align_y = align, 'CENTER'
        self._from_curve(curve, look, at, rot)

    def _from_curve(self, curve, look, at=(0, 0, 0), rot=(0, 0, 0)):
        obj = bpy.data.objects.new('curve', curve)
        bpy.context.scene.collection.objects.link(obj)
        bpy.context.view_layer.update()
        mesh = bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        part = bmesh.new()
        part.from_mesh(mesh)
        for layer in list(part.loops.layers.uv):
            part.loops.layers.uv.remove(layer)
        bpy.data.objects.remove(obj)
        bpy.data.meshes.remove(mesh)
        self._place(part, look, at, rot)
