"""A quick Cycles picture of the career objects, side by side, to judge them before they go into the museum."""
import math

import bpy

GAP = 1.15


def _material():
    mat = bpy.data.materials.new('look')
    mat.use_nodes = True
    n, link = mat.node_tree.nodes, mat.node_tree.links.new
    bsdf = n['Principled BSDF']
    color, uv, split = n.new('ShaderNodeVertexColor'), n.new('ShaderNodeUVMap'), n.new('ShaderNodeSeparateXYZ')
    color.layer_name = 'Color'
    glow = n.new('ShaderNodeMath')
    glow.operation, glow.use_clamp = 'SUBTRACT', False
    glow.inputs[1].default_value = 1
    high = n.new('ShaderNodeMath')
    high.operation = 'MAXIMUM'
    high.inputs[1].default_value = 0
    metal = n.new('ShaderNodeMath')
    metal.operation = 'COMPARE'
    metal.inputs[1].default_value, metal.inputs[2].default_value = 0.8, 0.21
    link(uv.outputs[0], split.inputs[0])
    link(color.outputs[0], bsdf.inputs['Base Color'])
    link(split.outputs[0], bsdf.inputs['Roughness'])
    link(split.outputs[1], glow.inputs[0])
    link(glow.outputs[0], high.inputs[0])
    link(high.outputs[0], bsdf.inputs['Emission Strength'])
    link(color.outputs[0], bsdf.inputs['Emission Color'])
    link(split.outputs[1], metal.inputs[0])
    link(metal.outputs[0], bsdf.inputs['Metallic'])
    return mat


def shoot(objects, path, columns=4, width=1600):
    scene = bpy.context.scene
    mat = _material()
    rows = math.ceil(len(objects) / columns)
    for i, o in enumerate(objects):
        o.data.materials.clear()
        o.data.materials.append(mat)
        o.location = ((i % columns - (min(columns, len(objects)) - 1) / 2) * GAP, 0, (rows - 1 - i // columns) * 0.95)
        bpy.ops.mesh.primitive_plane_add(size=1, location=(o.location.x, 0, o.location.z - 0.0005))
        shelf = bpy.context.object
        shelf.scale = (1.1, 0.5, 1)
    world = bpy.data.worlds.new('w')
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes['Background'].inputs[0].default_value = (0.8, 0.78, 0.74, 1)
    world.node_tree.nodes['Background'].inputs[1].default_value = 0.7
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy, sun.data.angle, sun.rotation_euler = 2.4, 0.3, (math.radians(38), 0, math.radians(-28))
    scene.collection.objects.link(sun)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    wide = min(columns, len(objects)) * GAP
    cam.data.type, cam.data.ortho_scale = 'ORTHO', wide
    cam.location, cam.rotation_euler = (-0.5, -4, rows * 0.475 - 0.1 + 1.0), (math.radians(76), 0, math.radians(-7))
    scene.collection.objects.link(cam)
    scene.camera = cam
    scene.render.engine = 'CYCLES'
    scene.cycles.samples, scene.cycles.use_denoising = 24, True
    scene.render.resolution_x, scene.render.resolution_y = width, int(width * (rows * 0.98) / wide)
    scene.view_settings.view_transform = 'AgX'
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
