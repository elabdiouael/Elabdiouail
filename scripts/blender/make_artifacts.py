"""
Models the objects of the career wall in Blender: one per file of scripts/blender/artifacts, written as one GLB
with a node per object, named like the id of its career step (tl-kyntus…).
Usage: python scripts/blender/make_artifacts.py [--only=kyntus,encg] [--out=file.glb] [--preview=file.png]
`npm run model:museum` also compresses the result into public/assets/models.
"""
import importlib
import math
import os
import pkgutil
import random
import sys

import bpy
import bmesh  # after bpy, which brings it
from mathutils import Vector
from mathutils.bvhtree import BVHTree

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import artifacts  # noqa: E402
from artifacts.kit import Kit  # noqa: E402

#: Faces meeting at less than this stay smooth.
SMOOTH = math.radians(38)
#: Shade kept in the vertex colours: rays per vertex, how far they look (m), and how dark a corner gets.
RAYS, REACH, DARK = 40, 0.16, 0.72
#: Longest edge that is not cut before the shade is measured (m).
LONG = 0.13


def directions(count):
    """Rays over the upper half ball, more of them near its pole."""
    out = []
    for i in range(count):
        z = math.sqrt((i + 0.5) / count)
        a = i * 2.399963
        r = math.sqrt(1 - z * z)
        out.append(Vector((r * math.cos(a), r * math.sin(a), z)))
    return out


def occlude(mesh):
    """Multiplies the colours by how much of the room each vertex sees (lights keep theirs)."""
    verts = [v.co.copy() for v in mesh.vertices]
    faces = [tuple(p.vertices) for p in mesh.polygons]
    floor = len(verts)
    ground = [Vector((x, y, 0)) for x, y in ((-2, -2), (2, -2), (2, 2), (-2, 2))]
    tree = BVHTree.FromPolygons(verts + ground, faces + [(floor, floor + 1, floor + 2, floor + 3)])
    glowing = set()
    uv = mesh.uv_layers[0].data
    for loop in mesh.loops:
        if uv[loop.index].uv.y > 1:
            glowing.add(loop.vertex_index)
    rays = directions(RAYS)
    color = mesh.color_attributes['Color'].data
    for v in mesh.vertices:
        if v.index in glowing:
            continue
        n = v.normal
        turn = n.to_track_quat('Z', 'Y')
        start = v.co + n * 0.0012
        hidden = sum(1 - hit[3] / REACH for hit in (tree.ray_cast(start, turn @ d, REACH) for d in rays) if hit[0]) / RAYS
        k = 1 - min(1, hidden * 1.35) * DARK
        c = color[v.index].color
        color[v.index].color = (c[0] * k, c[1] * k, c[2] * k, 1)


def refine(bm):
    """Cuts long edges, so the shade of a corner stays in the corner."""
    for _ in range(3):
        long = [e for e in bm.edges if e.calc_length() > LONG and all(len(f.verts) == 4 for f in e.link_faces)]
        if not long:
            return
        bmesh.ops.subdivide_edges(bm, edges=long, cuts=1, use_grid_fill=True)


def make(name):
    kit = Kit(name)
    importlib.import_module(f'artifacts.{name}').build(kit)
    mesh = bpy.data.meshes.new(name)
    refine(kit.bm)
    kit.bm.to_mesh(mesh)
    kit.bm.free()
    mesh.polygons.foreach_set('use_smooth', [True] * len(mesh.polygons))
    mesh.set_sharp_from_angle(angle=SMOOTH)
    mesh.color_attributes.active_color = mesh.color_attributes['Color']
    occlude(mesh)
    obj = bpy.data.objects.new(f'tl-{name}', mesh)
    bpy.context.scene.collection.objects.link(obj)
    weighted = obj.modifiers.new('normals', 'WEIGHTED_NORMAL')
    weighted.keep_sharp = True
    mesh.calc_loop_triangles()
    lo = [min(v.co[i] for v in mesh.vertices) for i in range(3)]
    hi = [max(v.co[i] for v in mesh.vertices) for i in range(3)]
    print(f'[artifacts] {name}: {len(mesh.loop_triangles)} triangles, x {lo[0]:.2f}..{hi[0]:.2f}, y {lo[1]:.2f}..{hi[1]:.2f}, z {lo[2]:.2f}..{hi[2]:.2f}', flush=True)
    return obj


def main():
    args = dict(a[2:].split('=', 1) for a in sys.argv if a.startswith('--') and '=' in a)
    every = [m.name for m in pkgutil.iter_modules(artifacts.__path__) if m.name != 'kit']
    names = args['only'].split(',') if 'only' in args else every
    random.seed(1)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    objects = [make(n) for n in names]
    if 'out' in args:
        bpy.ops.export_scene.gltf(filepath=os.path.abspath(args['out']), export_format='GLB', export_apply=True, export_materials='NONE',
                                  export_vertex_color='ACTIVE', export_all_vertex_colors=True, export_texcoords=True, export_normals=True, export_yup=True)
    if 'preview' in args:
        from preview import shoot
        shoot(objects, os.path.abspath(args['preview']))


if __name__ == '__main__':
    main()
