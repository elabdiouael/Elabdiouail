"""Cycles light rig + device setup for the museum lightmap bake (Blender 4.x).

Rebuilds the real-time lighting from bake-lights.json (three.js Y-up meters):
Nishita sky (sun disc off), golden sun lamp, window/skylight area portals,
~3000K gallery spots, 2700K practicals and toe-kick LED strips.
"""
import math

import bpy
from mathutils import Vector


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
    # Render denoiser settings (the baked images are denoised separately with OIDN).
    c.use_denoising = True
    c.denoiser = 'OPENIMAGEDENOISE'
    if hasattr(c, 'denoising_input_passes'):
        c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    # Never bake AgX/Filmic into a lightmap: three.js applies AgX once at display.
    bpy.context.scene.view_settings.view_transform = 'Standard'
    bpy.context.scene.view_settings.look = 'None'
    bpy.context.scene.view_settings.exposure = 0.0


def build_world(sky):
    world = bpy.data.worlds.new('MuseumSky')
    bpy.context.scene.world = world
    if bpy.app.version < (5, 0, 0):
        world.use_nodes = True  # always on (deprecated) in Blender 5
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
    if hasattr(tex, 'sun_disc'):
        tex.sun_disc = False  # direct sun comes from the sun lamp only
    d = to_blender(sky['sunDirection']).normalized()
    settings = {
        'sun_elevation': math.asin(max(-1.0, min(1.0, d.z))),
        'sun_rotation': math.atan2(d.x, d.y) % (2 * math.pi),
        'air_density': sky.get('airDensity', 1.0),
        'dust_density': sky.get('dustDensity', 1.0),
        'ozone_density': sky.get('ozoneDensity', 1.0),
    }
    for key, value in settings.items():
        if hasattr(tex, key):
            setattr(tex, key, value)
    bg = nodes.new('ShaderNodeBackground')
    bg.inputs['Strength'].default_value = sky.get('strength', 0.35)
    out = nodes.new('ShaderNodeOutputWorld')
    links.new(tex.outputs['Color'], bg.inputs['Color'])
    links.new(bg.outputs['Background'], out.inputs['Surface'])


def _aim(obj, direction):
    """Point the light's -Z axis along `direction` (three.js space)."""
    obj.rotation_mode = 'QUATERNION'
    obj.rotation_quaternion = to_blender(direction).normalized().to_track_quat('-Z', 'Y')


def _add_light(name, kind, data_setup, position=None, direction=None):
    light = bpy.data.lights.new(name, kind)
    data_setup(light)
    obj = bpy.data.objects.new(name, light)
    bpy.context.scene.collection.objects.link(obj)
    if position is not None:
        obj.location = to_blender(position)
    if direction is not None:
        _aim(obj, direction)
    return obj


def build_lights(rig):
    counts = {}
    for i, l in enumerate(rig['lights']):
        kind = l['type']
        counts[kind] = counts.get(kind, 0) + 1
        color = hex_to_linear(l['color'])
        name = f"bake_{kind}_{l.get('key', i)}"
        if kind == 'sun':
            # Sun lamps shine along -Z; the JSON direction points toward the sun.
            def setup(li, l=l, color=color):
                li.energy = l['strength']
                li.color = color
                li.angle = math.radians(l.get('angleDeg', 0.6))
            _add_light(name, 'SUN', setup, direction=[-c for c in l['direction']])
        elif kind == 'area':
            def setup(li, l=l, color=color):
                li.shape = 'RECTANGLE'
                li.size, li.size_y = l['size'][0], l['size'][1]
                li.energy = l['strength']
                li.color = color
            _add_light(name, 'AREA', setup, l['position'], l['direction'])
        elif kind == 'spot':
            def setup(li, l=l, color=color):
                li.energy = l['strength']
                li.color = color
                li.spot_size = math.radians(l.get('angleDeg', 38))
                li.spot_blend = l.get('blend', 0.65)
                li.shadow_soft_size = 0.03
            _add_light(name, 'SPOT', setup, l['position'], l['direction'])
        elif kind == 'point':
            def setup(li, l=l, color=color):
                li.energy = l['strength']
                li.color = color
                li.shadow_soft_size = l.get('radius', 0.05)
            _add_light(name, 'POINT', setup, l['position'])
    return counts
