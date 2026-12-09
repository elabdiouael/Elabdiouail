"""Lightmap UVs, bake targets, OIDN denoise, encoding and GLB verification."""
import json
import math
import os
import struct

import bpy
import numpy as np

LIGHTMAP_UV = 'UVMap_Lightmap'


def select_only(objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]


def unwrap_lightmap_uvs(objs, angle_deg=66.0, margin=0.015):
    """Non-overlapping 2nd UV channel packed across the whole bake group; UVMap untouched."""
    for o in objs:
        uvs = o.data.uv_layers
        layer = uvs.get(LIGHTMAP_UV) or uvs.new(name=LIGHTMAP_UV)
        uvs.active = layer
    select_only(objs)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(angle_deg), island_margin=margin, scale_to_bounds=False)
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.average_islands_scale()
    bpy.ops.uv.pack_islands(rotate=True, margin=margin)
    bpy.ops.object.mode_set(mode='OBJECT')


def neutral_albedo(objs):
    """Matte bounce albedo (keeps the imported warm base color, kills gloss)."""
    for o in objs:
        for slot in o.material_slots:
            m = slot.material
            if not m:
                continue
            m.use_nodes = True
            bsdf = m.node_tree.nodes.get('Principled BSDF')
            if bsdf:
                bsdf.inputs['Metallic'].default_value = 0.0
                bsdf.inputs['Roughness'].default_value = 1.0


def set_bake_target(objs, image):
    for o in objs:
        for slot in o.material_slots:
            nt = slot.material.node_tree
            node = nt.nodes.get('LightmapTarget') or nt.nodes.new('ShaderNodeTexImage')
            node.name = 'LightmapTarget'
            node.image = image
            uvn = nt.nodes.get('LightmapUV') or nt.nodes.new('ShaderNodeUVMap')
            uvn.name = 'LightmapUV'
            uvn.uv_map = LIGHTMAP_UV
            nt.links.new(uvn.outputs['UV'], node.inputs['Vector'])
            for n in nt.nodes:
                n.select = False
            node.select = True
            nt.nodes.active = node


def new_image(name, size):
    img = bpy.data.images.get(name)
    if img:
        bpy.data.images.remove(img)
    return bpy.data.images.new(name, size, size, alpha=False, float_buffer=True)


def bake_pass(objs, image, bake_type, pass_filter=None, margin=16, samples=None):
    scene = bpy.context.scene
    if samples is not None:
        scene.cycles.samples = samples
    set_bake_target(objs, image)
    select_only(objs)
    kwargs = dict(type=bake_type, margin=margin, use_clear=True, target='IMAGE_TEXTURES')
    if pass_filter:
        kwargs['pass_filter'] = pass_filter
    if bake_type == 'NORMAL':
        kwargs['normal_space'] = 'OBJECT'
    bpy.ops.object.bake(**kwargs)


def denoise(image, albedo, normal):
    """OpenImageDenoise via a compositor-only render (Image -> Denoise -> Composite)."""
    scene = bpy.data.scenes.new('LightmapDenoise')
    try:
        scene.render.resolution_x, scene.render.resolution_y = image.size
        scene.render.resolution_percentage = 100
        scene.view_settings.view_transform = 'Standard'
        scene.use_nodes = True
        nt = scene.node_tree
        nt.nodes.clear()
        src, alb, nor = (nt.nodes.new('CompositorNodeImage') for _ in range(3))
        src.image, alb.image, nor.image = image, albedo, normal
        # Baked normals are encoded 0..1; OIDN expects -1..1.
        mul = nt.nodes.new('CompositorNodeMixRGB'); mul.blend_type = 'MULTIPLY'; mul.use_clamp = False
        mul.inputs[2].default_value = (2, 2, 2, 1)
        sub = nt.nodes.new('CompositorNodeMixRGB'); sub.blend_type = 'SUBTRACT'; sub.use_clamp = False
        sub.inputs[2].default_value = (1, 1, 1, 1)
        nt.links.new(nor.outputs['Image'], mul.inputs[1])
        nt.links.new(mul.outputs['Image'], sub.inputs[1])
        dn = nt.nodes.new('CompositorNodeDenoise')
        if hasattr(dn, 'prefilter'):
            dn.prefilter = 'ACCURATE'
        dn.use_hdr = True
        nt.links.new(src.outputs['Image'], dn.inputs['Image'])
        nt.links.new(alb.outputs['Image'], dn.inputs['Albedo'])
        nt.links.new(sub.outputs['Image'], dn.inputs['Normal'])
        comp = nt.nodes.new('CompositorNodeComposite')
        nt.links.new(dn.outputs['Image'], comp.inputs['Image'])
        viewer = nt.nodes.new('CompositorNodeViewer')
        nt.links.new(dn.outputs['Image'], viewer.inputs['Image'])
        bpy.ops.render.render(scene=scene.name)
        result = bpy.data.images.get('Viewer Node')
        w, h = image.size
        px = np.empty(w * h * 4, dtype=np.float32)
        result.pixels.foreach_get(px)
        image.pixels.foreach_set(px)
        return True
    except Exception as exc:  # noqa: BLE001 — fall back to the raw (noisier) bake
        print(f'  ! OIDN denoise skipped: {exc}')
        return False
    finally:
        bpy.data.scenes.remove(scene)


def encode_and_save(image, path_no_ext, percentile=99.5):
    """Scale HDR irradiance into 0..1 (stores encodeScale), sRGB-encode, save WEBP or PNG."""
    w, h = image.size
    px = np.empty(w * h * 4, dtype=np.float32)
    image.pixels.foreach_get(px)
    rgb = px.reshape(-1, 4)[:, :3]
    lit = rgb.max(axis=1)
    lit = lit[lit > 1e-5]
    peak = float(np.percentile(lit, percentile)) if lit.size else 1.0
    peak = max(peak, 1e-4)
    px.reshape(-1, 4)[:, :3] = np.clip(rgb / peak, 0.0, 1.0)
    px.reshape(-1, 4)[:, 3] = 1.0
    image.pixels.foreach_set(px)

    scene = bpy.context.scene
    settings = scene.render.image_settings
    formats = {item.identifier for item in settings.bl_rna.properties['file_format'].enum_items}
    if 'WEBP' in formats:
        settings.file_format, ext = 'WEBP', '.webp'
        settings.quality = 92
    else:
        settings.file_format, ext = 'PNG', '.png'
        settings.color_depth = '16'
    settings.color_mode = 'RGB'
    path = path_no_ext + ext
    image.save_render(path, scene=scene)  # applies the 'Standard' (sRGB) view transform
    return os.path.basename(path), peak


def glb_texcoords(path):
    """Set of TEXCOORD_n attribute names present in every primitive of a GLB."""
    with open(path, 'rb') as f:
        data = f.read()
    length = struct.unpack('<I', data[12:16])[0]
    doc = json.loads(data[20:20 + length])
    sets = [
        {k for k in prim['attributes'] if k.startswith('TEXCOORD_')}
        for mesh in doc.get('meshes', []) for prim in mesh['primitives']
    ]
    return set.intersection(*sets) if sets else set()
