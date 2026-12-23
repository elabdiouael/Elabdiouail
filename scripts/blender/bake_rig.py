"""Cycles light rig + device setup for the museum lightmap bake.

Rebuilds the lighting from bake-lights.json (three.js Y-up meters) as switchable
light sets: fixtures (spots, coves, LED strips, lamps), sky (physical sky aimed
through window portals), sun, and the cinema screen.
"""
import math

import bpy
from mathutils import Matrix, Vector


def to_blender(v):
    """three.js (x, y, z) Y-up -> Blender (x, -z, y) Z-up."""
    return Vector((v[0], -v[2], v[1]))


def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_to_linear(hex_color):
    h = hex_color.lstrip('#')
    return tuple(srgb_to_linear(int(h[i:i + 2], 16) / 255.0) for i in (0, 2, 4))


def setup_device(preference='AUTO'):
    """GPU detection OPTIX -> CUDA -> HIP -> METAL -> ONEAPI, else multi-threaded CPU."""
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.render.threads_mode = 'AUTO'
    if preference == 'CPU':
        scene.cycles.device = 'CPU'
        return 'CPU'
    prefs = bpy.context.preferences.addons['cycles'].preferences
    for backend in ('OPTIX', 'CUDA', 'HIP', 'METAL', 'ONEAPI'):
        try:
            prefs.compute_device_type = backend
        except TypeError:
            continue
        if hasattr(prefs, 'refresh_devices'):
            prefs.refresh_devices()
        else:
            prefs.get_devices()
        gpus = [d for d in prefs.devices if d.type == backend]
        if gpus:
            for d in prefs.devices:
                d.use = d.type == backend
            scene.cycles.device = 'GPU'
            return backend
    scene.cycles.device = 'CPU'
    return 'CPU'


def configure_cycles(samples):
    c = bpy.context.scene.cycles
    c.samples = samples
    c.use_adaptive_sampling = True
    c.max_bounces = 8
    c.diffuse_bounces = 4
    c.glossy_bounces = 2
    c.transmission_bounces = 2
    c.transparent_max_bounces = 4
    c.caustics_reflective = False
    c.caustics_refractive = False
    c.use_denoising = False  # lightmaps are denoised on their own (bake_denoise.py)
    c.sample_clamp_indirect = 8.0
    # Never bake AgX/Filmic into a lightmap: three.js applies AgX once at display.
    bpy.context.scene.view_settings.view_transform = 'Standard'
    bpy.context.scene.view_settings.look = 'None'
    bpy.context.scene.view_settings.exposure = 0.0


def build_world(sky):
    """Physical sky without its sun disc. Returns the Background node (its strength is the switch)."""
    world = bpy.data.worlds.new('MuseumSky')
    bpy.context.scene.world = world
    if bpy.app.version < (5, 0, 0):
        world.use_nodes = True  # always on in Blender 5
    nodes, links = world.node_tree.nodes, world.node_tree.links
    nodes.clear()
    tex = nodes.new('ShaderNodeTexSky')
    # 'NISHITA' was renamed in Blender 5 (single / multiple scattering models).
    for sky_type in ('NISHITA', 'MULTIPLE_SCATTERING', 'SINGLE_SCATTERING', 'HOSEK_WILKIE'):
        try:
            tex.sky_type = sky_type
            break
        except TypeError:
            continue
    d = to_blender(sky['sunDirection']).normalized()
    settings = {
        'sun_disc': False,
        'sun_elevation': math.asin(max(-1.0, min(1.0, d.z))),
        'sun_rotation': math.atan2(d.x, d.y) % (2 * math.pi),
        'air_density': sky.get('airDensity', 1.0),
        'dust_density': sky.get('dustDensity', 1.0),
        'aerosol_density': sky.get('dustDensity', 1.0),
        'ozone_density': sky.get('ozoneDensity', 1.0),
    }
    for key, value in settings.items():
        if hasattr(tex, key):
            setattr(tex, key, value)
    bg = nodes.new('ShaderNodeBackground')
    out = nodes.new('ShaderNodeOutputWorld')
    links.new(tex.outputs['Color'], bg.inputs['Color'])
    links.new(bg.outputs['Background'], out.inputs['Surface'])
    return bg


def _aim(obj, direction):
    """Point the light's -Z axis along `direction` (three.js space)."""
    obj.rotation_mode = 'QUATERNION'
    obj.rotation_quaternion = to_blender(direction).normalized().to_track_quat('-Z', 'Y')


def _aim_strip(obj, direction, length_axis):
    """Area light shining along `direction` with its long side along a world axis."""
    axes = {'x': (1, 0, 0), 'y': (0, 1, 0), 'z': (0, 0, 1)}
    x = to_blender(axes[length_axis]).normalized()
    z = -to_blender(direction).normalized()
    z = (z - x * z.dot(x)).normalized()
    obj.rotation_mode = 'QUATERNION'
    obj.rotation_quaternion = Matrix((x, z.cross(x), z)).transposed().to_quaternion()


def _build_light(l):
    kind = l['type']
    light = bpy.data.lights.new(f"bake_{kind}_{l['key']}", {'area': 'AREA'}.get(kind, kind.upper()))
    light.energy = l['strength']
    light.color = hex_to_linear(l['color'])
    obj = bpy.data.objects.new(light.name, light)
    bpy.context.scene.collection.objects.link(obj)
    if 'position' in l:
        obj.location = to_blender(l['position'])
    if kind == 'sun':
        light.angle = math.radians(l.get('angleDeg', 0.6))
        _aim(obj, [-c for c in l['direction']])  # the JSON direction points toward the sun
    elif kind == 'area':
        light.shape = 'RECTANGLE'
        light.size, light.size_y = l['size']
        light.cycles.is_portal = bool(l.get('portal'))
        if 'lengthAxis' in l:
            _aim_strip(obj, l['direction'], l['lengthAxis'])
        else:
            _aim(obj, l['direction'])
    elif kind == 'spot':
        light.spot_size = math.radians(l.get('angleDeg', 38))
        light.spot_blend = l.get('blend', 0.65)
        light.shadow_soft_size = 0.035
        _aim(obj, l['direction'])
    else:
        light.shadow_soft_size = l.get('radius', 0.05)
    return obj


class LightRig:
    """All lights of the museum, one set switched on at a time."""

    def __init__(self, spec):
        self.sky = spec['sky']
        self.background = build_world(spec['sky'])
        self.sets = {}
        for l in spec['lights']:
            name = 'sky' if l['layer'] == 'daylight' else l['layer']
            self.sets.setdefault(name, []).append(_build_light(l))

    def summary(self):
        return {name: len(objs) for name, objs in self.sets.items()}

    def enable(self, name):
        for key, objs in self.sets.items():
            for o in objs:
                o.hide_render = key != name
        self.background.inputs['Strength'].default_value = self.sky['strength'] if name == 'sky' else 0.0
