"""Cycles lightmap baker for the museum (Blender 4.2+ / 5.x, or `pip install bpy`).

    blender --background --python scripts/bake_lightmaps.py -- --samples=128
    python scripts/bake_lightmaps.py -- --samples=32 --resolution=1024
    (run via `npm run bake:lightmaps`, which exports the inputs first)

Every bake group gets TWO irradiance layers that the site tints live:
  A  the museum's own fixtures (spots, coves, LEDs, lamps);
  B  daylight = sky + sunlight bounced indoors (the sun's direct pool stays
     real-time, with its shadow map), or for `cinema` the white cinema screen.
Each light set is traced once at full HDR into --work-dir (*.npy). Re-running with
--resume keeps finished passes, so mixing or encoding again takes seconds.
Outputs: public/assets/baked/{bake-manifest.json, lightmap-uvs.bin, lightmaps/*}.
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

import bake_denoise  # noqa: E402
import bake_io  # noqa: E402
import bake_props  # noqa: E402
import bake_rig  # noqa: E402
from bake_io import log  # noqa: E402

REPO = os.path.dirname(HERE)
# Light set -> Cycles pass filter. Sunlight is only baked once it has bounced.
PASSES = {
    'fixtures': {'DIRECT', 'INDIRECT'},
    'sky': {'DIRECT', 'INDIRECT'},
    'sun': {'INDIRECT'},
    'film': {'DIRECT', 'INDIRECT'},
}


def parse_args():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    p = argparse.ArgumentParser(description='Bake museum lightmaps with Cycles.')
    p.add_argument('--samples', type=int, default=128)
    p.add_argument('--resolution', type=int, default=2048, help='Walls and cinema; floors get 3/4, accents 1/4 of it.')
    p.add_argument('--margin', type=int, default=8, help='Texels grown around each UV island.')
    p.add_argument('--input-dir', default='/tmp/museum-bake')
    p.add_argument('--work-dir', default='', help='HDR passes (default: <input-dir>/passes).')
    p.add_argument('--out-dir', default=os.path.join(REPO, 'public', 'assets', 'baked'))
    p.add_argument('--device', default='AUTO', choices=('AUTO', 'CPU'))
    p.add_argument('--groups', default='', help='Only these groups, comma separated.')
    p.add_argument('--resume', action='store_true', help='Keep HDR passes already traced at the same settings.')
    return p.parse_args(argv)


def group_size(args, group):
    share = {'floors': 0.75, 'architecture_accents': 0.25}.get(group, 1)
    return int(args.resolution * share)


def trace_group(args, work, group, objs, rig):
    """Traces (or reloads) every light set of one group -> {set: HDR array}."""
    size = group_size(args, group)
    sets = ['fixtures', 'film'] if group == 'cinema' else ['fixtures', 'sky', 'sun']
    guides = None
    out = {}
    for name in sets:
        path = os.path.join(work, f'{group}.{name}.{size}.{args.samples}.npy')
        cached = bake_io.load_pass(path) if args.resume else None
        if cached is not None:
            log(f'  {group}/{name}: reusing {os.path.basename(path)}')
            out[name] = cached
            continue
        if guides is None:
            guides = bake_io.guide_passes(objs, group, size)
            covered = bake_io.pixels(guides[0])[..., :3].max(axis=2) > 1e-4
        rig.enable(name)
        t = time.time()
        image = bake_io.new_image(f'{group}_{name}', size)
        bake_io.bake_pass(objs, image, 'DIFFUSE', PASSES[name], samples=args.samples)
        traced = time.time() - t
        clean, how = bake_denoise.denoise(image, *guides)
        out[name] = bake_io.dilate(clean, covered, args.margin)
        bake_io.save_pass(path, out[name])
        log(f'  {group}/{name}: {size}px traced in {traced:.0f}s, denoised with {how}')
    return out


def main():
    args = parse_args()
    t0 = time.time()
    work = args.work_dir or os.path.join(args.input_dir, 'passes')
    lm_dir = os.path.join(args.out_dir, 'lightmaps')
    os.makedirs(work, exist_ok=True)
    os.makedirs(lm_dir, exist_ok=True)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    device = bake_rig.setup_device(args.device)
    bake_rig.configure_cycles(args.samples)
    log(f'Blender {bpy.app.version_string}, Cycles on {device}, {args.samples} samples, {args.resolution}px')

    with open(os.path.join(args.input_dir, 'bake-lights.json'), encoding='utf-8') as f:
        spec = json.load(f)
    with open(os.path.join(args.input_dir, 'bake-scene.json'), encoding='utf-8') as f:
        layout = json.load(f)
    bpy.ops.import_scene.gltf(filepath=os.path.join(args.input_dir, 'museum-shell-raw.glb'), merge_vertices=False)
    shell = {o.name: o for o in bpy.context.scene.objects if o.type == 'MESH' and o.name in layout['meshes']}
    missing = set(layout['meshes']) - set(shell)
    if missing:
        raise SystemExit(f'shell meshes missing after import: {sorted(missing)}')
    log(f'props: {bake_props.place_props(layout["props"], os.path.join(args.input_dir, "props"))} scanned models')
    rig = bake_rig.LightRig(spec)
    log(f'lights: {rig.summary()}')

    groups = {}
    for group in layout['groups']:
        objs = [shell[n] for n, m in layout['meshes'].items() if m['group'] == group]
        bake_io.neutral_albedo(objs)
        bake_io.unwrap_lightmap_uvs(objs)
        if args.groups and group not in args.groups.split(','):
            continue
        log(f'{group}: {len(objs)} meshes')
        hdr = trace_group(args, work, group, objs, rig)
        mix = spec['daylightMix']
        second = hdr['film'] if group == 'cinema' else hdr['sky'] * mix['sky'] + hdr['sun'] * mix['sunBounce']
        layers = [bake_io.encode_and_save(px, os.path.join(lm_dir, f'{group}-{key}')) for key, px in (('a', hdr['fixtures']), ('b', second))]
        groups[group] = {'layers': [{'file': f'lightmaps/{f}', 'encodeScale': s} for f, s in layers]}
        log(f'  -> {", ".join(f"{f} (x{s:.2f})" for f, s in layers)}')

    uvs = bake_io.write_lightmap_uvs(shell, os.path.join(args.out_dir, 'lightmap-uvs.bin'))
    manifest = {
        'status': 'baked',
        'version': 2,
        'shellVersion': layout['shellVersion'],
        'generatedAt': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
        'blender': bpy.app.version_string,
        'samples': args.samples,
        'resolution': args.resolution,
        'uvs': 'lightmap-uvs.bin',
        'logRange': bake_io.LOG_RANGE,
        'groups': groups,
        'meshes': {name: {'group': m['group'], **uvs[name]} for name, m in layout['meshes'].items()},
    }
    with open(os.path.join(args.out_dir, 'bake-manifest.json'), 'w', encoding='utf-8') as f:
        json.dump(manifest, f, indent=2)
        f.write('\n')
    log(f'done in {time.time() - t0:.0f}s -> {args.out_dir}')


if __name__ == '__main__':
    main()
