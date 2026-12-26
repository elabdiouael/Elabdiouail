"""Places the scanned models (occluders and colour bleeding only, never lightmapped)."""
import os

import bpy
from mathutils import Matrix, Vector


def _bounds(objs):
    bpy.context.view_layer.update()
    pts = [o.matrix_world @ v.co for o in objs for v in o.data.vertices]
    lo = Vector((min(p[i] for p in pts) for i in range(3)))
    hi = Vector((max(p[i] for p in pts) for i in range(3)))
    return lo, hi


def _keep_roots(imported, names, exact=False):
    """The variant roots listed in assets.config `nodes` (all of them when None)."""
    roots = [o for o in imported if o.parent is None]
    if not names:
        return roots
    return [o for o in roots if o.name.split('.')[0] in names] or ([] if exact else roots)


def _meshes_under(roots):
    out = []
    for r in roots:
        out += [o for o in (r, *r.children_recursive) if o.type == 'MESH']
    return out


def place_props(props, props_dir):
    """Mirrors utils/normalizeAndGroundModel.js: scale to height, center, stand on the floor (`exact` = keep size and origin)."""
    placed = 0
    for p in props:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=os.path.join(props_dir, os.path.basename(p['file'])))
        imported = [o for o in bpy.data.objects if o not in before]
        meshes = _meshes_under(_keep_roots(imported, p['nodes'], p.get('exact')))
        if not meshes:  # a career step without a modelled object
            for o in imported:
                bpy.data.objects.remove(o)
            continue
        lo, hi = _bounds(meshes)
        x, y, z = p['pos']
        if p.get('exact'):
            scale, center = 1, Vector()
        else:
            scale = p['height'] / max(hi.z - lo.z, 1e-6)
            center = Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z))
        place = Matrix.Translation((x, -z, y)) @ Matrix.Rotation(p['rotY'], 4, 'Z') @ Matrix.Scale(scale, 4) @ Matrix.Translation(-center)
        worlds = {o: place @ o.matrix_world for o in meshes}
        for o, world in worlds.items():
            o.parent = None
            o.matrix_world = world
        for o in imported:
            if o not in worlds:
                bpy.data.objects.remove(o)
        placed += 1
    return placed
