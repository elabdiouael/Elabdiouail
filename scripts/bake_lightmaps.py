"""Headless Blender 4.x Cycles lightmap baker for the museum shell.

    blender --background --python scripts/bake_lightmaps.py -- --samples=128
    (64 = quick preview, 256 = final; run via `npm run bake:lightmaps`)

1. Clears the scene, imports /tmp/museum-shell-raw.glb + /tmp/bake-lights.json.
2. Cycles on the best device (OPTIX -> CUDA -> HIP -> METAL -> ONEAPI -> CPU),
   8 / 4 / 2 bounces, Nishita sky + sun, area portals, spots and 2700K practicals.
3. Per bake group (walls_ceilings, floors, architecture_accents): Smart UV Project
   into UVMap_Lightmap (UVMap untouched), bake pure diffuse irradiance
   (direct + indirect, no color), OIDN denoise with albedo + normal, encode to
   0..1 with a stored scale, save WEBP (PNG fallback) in public/assets/baked/lightmaps.
4. Exports public/assets/baked/museum-shell-baked.glb (UVMap -> TEXCOORD_0,
   UVMap_Lightmap -> TEXCOORD_1) and bake-manifest.json.
"""
import argparse
import datetime
import json
import os
import sys
import time

import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, 'blender'))

import bake_io  # noqa: E402
import bake_rig  # noqa: E402
from bake_io import log  # noqa: E402

GROUPS = ('walls_ceilings', 'floors', 'architecture_accents')
REPO = os.path.dirname(HERE)


def parse_args():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    p = argparse.ArgumentParser(description='Bake museum lightmaps with Cycles.')
    p.add_argument('--samples', type=int, default=128)
    p.add_argument('--resolution', type=int, default=2048)
    p.add_argument('--margin', type=int, default=16)
    p.add_argument('--input', default='/tmp/museum-shell-raw.glb')
    p.add_argument('--lights', default='/tmp/bake-lights.json')
    p.add_argument('--out-dir', default=os.path.join(REPO, 'public', 'assets', 'baked'))
    p.add_argument('--device', default='AUTO', choices=('AUTO', 'CPU'))
    p.add_argument('--accent-resolution', type=int, default=0,
                   help='Lightmap size for the small accent pieces (default: half of --resolution, min 1024).')
    p.add_argument('--resume', action='store_true',
                   help='Reuse group lightmaps already saved by an interrupted bake (same samples/resolution).')
    p.add_argument('--known-scales', default='',
                   help='For lightmaps saved before sidecars existed: "walls_ceilings:8.4694,floors:8.0685".')
    return p.parse_args(argv)


def group_resolution(args, name):
    if name != 'architecture_accents':
        return args.resolution
    return args.accent_resolution or max(1024, args.resolution // 2)


def known_scales(text):
    out = {}
    for part in filter(None, (t.strip() for t in text.split(','))):
        key, _, value = part.partition(':')
        out[key.strip()] = float(value)
    return out


def reusable(lm_dir, name, args, scales):
    """Group entry from a previous (interrupted) bake, or None."""
    if not args.resume:
        return None
    sidecar = os.path.join(lm_dir, f'{name}.json')
    if os.path.exists(sidecar):
        with open(sidecar, encoding='utf-8') as f:
            entry = json.load(f)
        same = entry.get('samples') == args.samples and entry.get('resolution') == group_resolution(args, name)
        if same and os.path.exists(os.path.join(lm_dir, os.path.basename(entry['file']))):
            return entry
        return None
    if name in scales:
        for ext in ('.webp', '.png'):
            if os.path.exists(os.path.join(lm_dir, name + ext)):
                return {'file': f'lightmaps/{name}{ext}', 'encodeScale': scales[name], 'denoised': 'reused'}
    return None


def group_of(name):
    if name.startswith('shell_floor'):
        return 'floors'
    if name.startswith(('shell_walls', 'shell_ceiling', 'shell_reveal')):
        return 'walls_ceilings'
    return 'architecture_accents'


def uv_mode_of(name):
    return 'box' if group_of(name) == 'architecture_accents' else 'quad'


def export_glb(path, keep_uv0=True):
    for o in bpy.context.scene.objects:
        o.select_set(o.type == 'MESH')
        if o.type == 'MESH':
            uvs = o.data.uv_layers
            if not keep_uv0 and 'UVMap' in uvs:
                uvs.remove(uvs['UVMap'])
            uvs.active_index = 0
    bpy.ops.export_scene.gltf(
        filepath=path, export_format='GLB', use_selection=True, export_texcoords=True,
        export_normals=True, export_materials='NONE', export_yup=True, export_apply=False,
    )


def main():
    args = parse_args()
    t0 = time.time()
    lm_dir = os.path.join(args.out_dir, 'lightmaps')
    os.makedirs(lm_dir, exist_ok=True)

    log(f'Blender {bpy.app.version_string}, preparing scene')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    device = bake_rig.setup_device(args.device)
    bake_rig.configure_cycles(args.samples)
    log(f'Cycles on {device}, {args.samples} samples, {args.resolution}px')

    bpy.ops.import_scene.gltf(filepath=args.input, merge_vertices=False)
    with open(args.lights, encoding='utf-8') as f:
        rig = json.load(f)
    bake_rig.build_world(rig['sky'])
    log(f'lights: {bake_rig.build_lights(rig)}')

    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH' and o.name.startswith('shell_')]
    groups = {}
    scales = known_scales(args.known_scales)
    for name in GROUPS:
        objs = [o for o in meshes if group_of(o.name) == name]
        if not objs:
            continue
        log(f'{name}: {len(objs)} meshes')
        bake_io.neutral_albedo(objs)
        bake_io.unwrap_lightmap_uvs(objs)  # deterministic: same UVs as the reused bake
        previous = reusable(lm_dir, name, args, scales)
        if previous:
            previous['meshes'] = sorted(o.name for o in objs)
            groups[name] = previous
            log(f'  {name}: reusing {previous["file"]} (encodeScale {previous["encodeScale"]:.4f})')
            continue
        size = group_resolution(args, name)
        light = bake_io.new_image(f'lm_{name}', size)
        albedo = bake_io.new_image(f'lm_{name}_albedo', size)
        normal = bake_io.new_image(f'lm_{name}_normal', size)
        log(f'  {name}: albedo + normal guide passes')
        bake_io.bake_pass(objs, albedo, 'DIFFUSE', {'COLOR'}, args.margin, samples=8)
        bake_io.bake_pass(objs, normal, 'NORMAL', None, args.margin, samples=8)
        log(f'  {name}: path tracing {args.samples} spp at {size}px (the long step)...')
        t = time.time()
        bake_io.bake_pass(objs, light, 'DIFFUSE', {'DIRECT', 'INDIRECT'}, args.margin, samples=args.samples)
        log(f'  {name}: traced in {time.time() - t:.0f}s, denoising')
        denoised = bake_io.denoise(light, albedo, normal)
        file, scale = bake_io.encode_and_save(light, os.path.join(lm_dir, name))
        groups[name] = {'file': f'lightmaps/{file}', 'encodeScale': scale, 'denoised': denoised,
                        'meshes': sorted(o.name for o in objs)}
        # Sidecar so an interrupted bake can resume with --resume.
        with open(os.path.join(lm_dir, f'{name}.json'), 'w', encoding='utf-8') as f:
            json.dump({**groups[name], 'samples': args.samples, 'resolution': size}, f, indent=2)
        log(f'  -> {file} (encodeScale {scale:.4f}, denoised={denoised})')

    glb_path = os.path.join(args.out_dir, 'museum-shell-baked.glb')
    export_glb(glb_path, keep_uv0=True)
    lightmap_uv = 1
    if 'TEXCOORD_1' not in bake_io.glb_texcoords(glb_path):
        # Some exporter versions drop UV maps no material uses: ship the lightmap
        # UVs alone in TEXCOORD_0; the runtime rebuilds the tiled-PBR uv0 itself.
        log('TEXCOORD_1 missing, re-exporting with lightmap UVs in TEXCOORD_0')
        export_glb(glb_path, keep_uv0=False)
        lightmap_uv = 0

    manifest = {
        'status': 'baked',
        'version': 1,
        'generatedAt': datetime.datetime.now(datetime.timezone.utc).isoformat(),
        'blender': bpy.app.version_string,
        'device': device,
        'samples': args.samples,
        'resolution': args.resolution,
        'shell': 'museum-shell-baked.glb',
        'lightmapUv': lightmap_uv,
        'colorSpace': 'srgb',
        'groups': groups,
        'meshes': {o.name: {'group': group_of(o.name), 'uvMode': uv_mode_of(o.name)} for o in meshes},
    }
    with open(os.path.join(args.out_dir, 'bake-manifest.json'), 'w', encoding='utf-8') as f:
        json.dump(manifest, f, indent=2)
    log(f'done in {time.time() - t0:.0f}s -> {args.out_dir}')


if __name__ == '__main__':
    main()
