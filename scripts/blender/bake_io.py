"""Lightmap UVs, bake passes, HDR pass cache and LDR encoding."""
import math
import os
import sys
import time

import bpy
import numpy as np

LIGHTMAP_UV = 'UVMap_Lightmap'
UV_PAD = 0.0035  # gap between islands, as a fraction of the atlas
LOG_RANGE = 300  # brightest : darkest value the 8-bit log encoding resolves
_T0 = time.time()


def log(msg):
    """Timestamped, flushed progress line (Blender's stdout is block-buffered when piped)."""
    print(f'[bake {time.time() - _T0:6.0f}s] {msg}', flush=True)
    sys.stdout.flush()


def select_only(objs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]


def unwrap_lightmap_uvs(objs, angle_deg=66.0):
    """Non-overlapping lightmap UVs packed across the whole group, texel density equalised."""
    for o in objs:
        uvs = o.data.uv_layers
        uvs.active = uvs.get(LIGHTMAP_UV) or uvs.new(name=LIGHTMAP_UV)
    select_only(objs)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(angle_deg), island_margin=0, scale_to_bounds=False)
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.average_islands_scale()
    # Axis-aligned islands: wall edges follow texel rows, so shadows never stair-step.
    bpy.ops.uv.pack_islands(rotate=True, rotate_method='AXIS_ALIGNED', scale=True, margin_method='FRACTION', margin=UV_PAD)
    bpy.ops.object.mode_set(mode='OBJECT')


def neutral_albedo(objs):
    """Matte bounce albedo (keeps the exported base colour, kills gloss)."""
    for o in objs:
        for slot in o.material_slots:
            bsdf = slot.material and slot.material.node_tree.nodes.get('Principled BSDF')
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


def bake_pass(objs, image, bake_type, pass_filter=None, samples=None):
    """Bakes without a margin: Blender would smear undenoised edge texels outwards (see `dilate`)."""
    if samples is not None:
        bpy.context.scene.cycles.samples = samples
    set_bake_target(objs, image)
    select_only(objs)
    kwargs = dict(type=bake_type, margin=0, use_clear=True, target='IMAGE_TEXTURES')
    if pass_filter:
        kwargs['pass_filter'] = pass_filter
    if bake_type == 'NORMAL':
        kwargs['normal_space'] = 'OBJECT'
    bpy.ops.object.bake(**kwargs)


def guide_passes(objs, group, size):
    """(albedo, normal) images steering the denoiser."""
    albedo = new_image(f'{group}_albedo', size)
    normal = new_image(f'{group}_normal', size)
    bake_pass(objs, albedo, 'DIFFUSE', {'COLOR'}, samples=4)
    bake_pass(objs, normal, 'NORMAL', None, samples=4)
    return albedo, normal


def pixels(image):
    w, h = image.size
    px = np.empty(w * h * 4, dtype=np.float32)
    image.pixels.foreach_get(px)
    return px.reshape(h, w, 4)


def dilate(px, covered, steps):
    """Grows the (denoised) islands into the empty texels around them, one texel per step."""
    rgb = px[..., :3] * covered[..., None]
    mask = covered.astype(np.float32)
    for _ in range(steps):
        acc, weight = np.zeros_like(rgb), np.zeros_like(mask)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)):
            acc += np.roll(rgb, (dy, dx), axis=(0, 1))
            weight += np.roll(mask, (dy, dx), axis=(0, 1))
        grow = (mask == 0) & (weight > 0)
        rgb[grow] = acc[grow] / weight[grow][:, None]
        mask[grow] = 1
    out = px.copy()
    out[..., :3] = rgb
    return out


def save_pass(path, px):
    np.save(path, px[..., :3].astype(np.float16))


def load_pass(path):
    if not os.path.exists(path):
        return None
    px = np.load(path).astype(np.float32)
    return np.concatenate([px, np.ones((*px.shape[:2], 1), np.float32)], axis=2)


def encode_and_save(px, path_no_ext, percentile=99.7, cap=2.5):
    """Log-encodes HDR irradiance into 8 bits and saves it losslessly (PNG if WebP is missing).

    Every code step is ~2 % brighter than the last, so dim walls do not band. `cap` clips
    the glow right beside a lamp, which renders pure white anyway.
    """
    rgb = px[..., :3]
    lit = rgb.max(axis=2)
    lit = lit[lit > 1e-5]
    peak = max(min(float(np.percentile(lit, percentile)), cap) if lit.size else 1.0, 1e-4)
    out = np.ones_like(px)
    out[..., :3] = np.log2(1.0 + LOG_RANGE * np.clip(rgb / peak, 0.0, 1.0)) / np.log2(1.0 + LOG_RANGE)
    h, w = rgb.shape[:2]
    # A plain non-color image, so no scene view transform is involved.
    img = bpy.data.images.new('LightmapEncode', w, h, alpha=False, float_buffer=False)
    img.colorspace_settings.name = 'Non-Color'
    img.pixels.foreach_set(out.ravel())
    formats = {i.identifier for i in img.bl_rna.properties['file_format'].enum_items}
    img.file_format, ext = ('WEBP', '.webp') if 'WEBP' in formats else ('PNG', '.png')
    img.save(filepath=path_no_ext + ext, quality=100)  # 100 = lossless WebP
    bpy.data.images.remove(img)
    return os.path.basename(path_no_ext + ext), peak


def write_lightmap_uvs(objs, path):
    """Packs per-vertex lightmap UVs (uint16 pairs, glTF vertex order, v down) -> {name: slice}."""
    info, chunks, offset = {}, [], 0
    for name in sorted(objs):
        mesh = objs[name].data
        loops = np.empty(len(mesh.loops), dtype=np.int32)
        mesh.loops.foreach_get('vertex_index', loops)
        uv = np.empty(len(mesh.loops) * 2, dtype=np.float32)
        mesh.uv_layers[LIGHTMAP_UV].data.foreach_get('uv', uv)
        per_vertex = np.zeros((len(mesh.vertices), 2), dtype=np.float32)
        per_vertex[loops] = uv.reshape(-1, 2)
        per_vertex[:, 1] = 1.0 - per_vertex[:, 1]
        chunks.append(np.round(np.clip(per_vertex, 0, 1) * 65535).astype('<u2'))
        info[name] = {'offset': offset, 'count': len(mesh.vertices)}
        offset += len(mesh.vertices)
    np.concatenate(chunks).tofile(path)
    return info
