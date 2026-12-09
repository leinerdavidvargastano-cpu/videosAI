# Zen Travel · «Planear un paseo por tu cuenta» (2026-12-09): the Blender shot.
# A lone suitcase in an empty airport hall at night, a departures board where the Medellín flight
# reads CANCELADO, and a slow push-in. Built and rendered entirely by code with Blender 5.3 (EEVEE).
#   blender.exe --background --python scripts/blender/aeropuerto.py -- <out_dir> [frames] [scale%]
import math
import sys

import bpy

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[0] if argv else "//aeropuerto/"
FRAMES = int(argv[1]) if len(argv) > 1 else 120
SCALE = int(argv[2]) if len(argv) > 2 else 100

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

ZEN_GREEN = (0.008, 0.085, 0.024, 1)
LIME = (0.69, 0.75, 0.016, 1)


def mat(name, color, rough=0.5, metal=0.0, emit=None, strength=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = color
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = emit
        b.inputs["Emission Strength"].default_value = strength
    return m


def box(name, size, loc, material, bevel=0.0, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        mod = o.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 4
    o.data.materials.append(material)
    bpy.ops.object.shade_smooth()
    return o


def text(body, loc, size, material, align="LEFT", rot=(math.radians(90), 0, 0)):
    bpy.ops.object.text_add(location=loc, rotation=rot)
    t = bpy.context.object
    t.data.body = body
    t.data.size = size
    t.data.align_x = align
    t.data.extrude = 0.002
    t.data.materials.append(material)
    return t


# ---------- Hall: glossy floor, back wall with big windows, rows of seats ----------
floor = mat("piso", (0.05, 0.055, 0.065, 1), rough=0.12)
box("piso", (40, 60, 0.1), (0, 10, -0.05), floor)
wall = mat("pared", (0.11, 0.12, 0.14, 1), rough=0.7)
box("pared_alta", (40, 0.3, 5), (0, 16, 11.5), wall)
box("zocalo", (40, 0.3, 1.4), (0, 16, 0.7), wall)
# The windows are open glass: the night sky (world colour) and the runway lights show through.
box("pista", (80, 60, 0.1), (0, 46, -0.05), mat("asfalto", (0.01, 0.012, 0.016, 1), rough=0.6))
frame = mat("marco", (0.02, 0.02, 0.025, 1), rough=0.4, metal=0.8)
for i in range(-3, 5):
    box(f"columna{i}", (0.5, 0.4, 14), (i * 4.0 - 2.0, 15.6, 7), frame)

seat = mat("silla", (0.06, 0.07, 0.09, 1), rough=0.35, metal=0.3)
leg = mat("pata", (0.4, 0.42, 0.45, 1), rough=0.25, metal=1.0)
for row, y in enumerate((6.0, 9.5)):
    for side in (-1, 1):
        for k in range(5):
            x = side * (3.2 + k * 0.75)
            box(f"asiento{row}{side}{k}", (0.66, 0.6, 0.12), (x, y, 0.48), seat, bevel=0.04)
            box(f"respaldo{row}{side}{k}", (0.66, 0.12, 0.62), (x, y + 0.3, 0.82), seat, bevel=0.04)
        box(f"barra{row}{side}", (3.9, 0.12, 0.08), (side * 4.7, y, 0.36), leg)
        box(f"pata{row}{side}a", (0.08, 0.4, 0.36), (side * 3.1, y, 0.18), leg)
        box(f"pata{row}{side}b", (0.08, 0.4, 0.36), (side * 6.3, y, 0.18), leg)

# ---------- Departures board (the flight to Medellín is cancelled) ----------
panel = mat("panel", (0.01, 0.01, 0.012, 1), rough=0.3, emit=(0.01, 0.012, 0.02, 1), strength=1)
box("tablero", (6.4, 0.25, 3.6), (0, 13.5, 5.4), panel, bevel=0.06)
box("poste", (0.25, 0.25, 4), (0, 13.6, 1.8), frame)
amber = mat("ambar", (0, 0, 0, 1), emit=(1.0, 0.62, 0.12, 1), strength=6)
white = mat("blanco", (0, 0, 0, 1), emit=(0.9, 0.92, 1.0, 1), strength=4)
green = mat("verde", (0, 0, 0, 1), emit=(0.3, 1.0, 0.35, 1), strength=5)
red = mat("rojo", (0, 0, 0, 1), emit=(1.0, 0.0, 0.0, 1), strength=7)
Y = 13.36
text("SALIDAS", (-2.9, Y, 6.65), 0.42, amber)
rows = [
    ("BOGOTÁ", "A TIEMPO", green),
    ("CARTAGENA", "A TIEMPO", green),
    ("MEDELLÍN", "CANCELADO", red),
    ("SAN ANDRÉS", "DEMORADO", amber),
]
for k, (city, state, m) in enumerate(rows):
    z = 5.95 - k * 0.68
    text(city, (-2.9, Y, z), 0.34, white)
    text(state, (2.9, Y, z), 0.34, m, align="RIGHT")
box("linea", (5.8, 0.02, 0.03), (0, Y, 6.45), amber)

# CANCELADO blinks: its emission drops every half second.
em = red.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
for f in range(1, FRAMES + 1, 15):
    em.default_value = 7
    em.keyframe_insert("default_value", frame=f)
    em.default_value = 0.8
    em.keyframe_insert("default_value", frame=f + 8)

# Runway and city lights behind the windows.
import random
random.seed(7)
for c, n in (((1.0, 0.55, 0.15, 1), 40), ((0.3, 0.6, 1.0, 1), 25), ((1.0, 0.1, 0.05, 1), 10)):
    lm = mat(f"pista{n}", (0, 0, 0, 1), emit=c, strength=12)
    for _ in range(n):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.06, location=(random.uniform(-16, 16), random.uniform(22, 60), random.uniform(1.6, 6.0)), segments=8, ring_count=4)
        bpy.context.object.data.materials.append(lm)

# ---------- The lone suitcase (Zen green with lime straps), slightly turned ----------
shell = mat("maleta", ZEN_GREEN, rough=0.28, metal=0.1)
strap = mat("correa", LIME, rough=0.5)
black = mat("negro", (0.01, 0.01, 0.01, 1), rough=0.4)
alu = mat("aluminio", (0.75, 0.77, 0.8, 1), rough=0.2, metal=1.0)
case = box("maleta", (0.62, 0.32, 0.92), (0, 0, 0.56), shell, bevel=0.07)
parts = [case]
for z in (0.32, 0.8):
    parts.append(box(f"correa{z}", (0.64, 0.34, 0.06), (0, 0, z), strap))
for dx in (-0.13, 0.13):
    parts.append(box(f"tubo{dx}", (0.035, 0.035, 0.55), (dx, 0.12, 1.28), alu))
parts.append(box("manija", (0.32, 0.06, 0.05), (0, 0.12, 1.55), black, bevel=0.02))
for dx in (-0.24, 0.24):
    for dy in (-0.1, 0.1):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.045, depth=0.04, location=(dx, dy, 0.06), rotation=(0, math.radians(90), 0))
        w = bpy.context.object
        w.data.materials.append(black)
        parts.append(w)
pivot = bpy.data.objects.new("pivote_maleta", None)
scene.collection.objects.link(pivot)
for p in parts:
    p.parent = pivot
pivot.location = (0.0, 3.0, 0.0)
pivot.rotation_euler = (0, 0, math.radians(-22))

# ---------- Light ----------
world = bpy.data.worlds.new("mundo")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.006, 0.014, 0.045, 1)
scene.world = world


def area(name, loc, rot, energy, color, size):
    bpy.ops.object.light_add(type="AREA", location=loc, rotation=rot)
    l = bpy.context.object
    l.name = name
    l.data.energy = energy
    l.data.color = color
    l.data.size = size
    return l


area("cenital", (0, 3, 6), (0, 0, 0), 900, (0.75, 0.85, 1.0), 1.6)  # cold pool of light over the suitcase
area("calida", (-3, 0.5, 2.5), (math.radians(70), 0, math.radians(-60)), 180, (1.0, 0.7, 0.45), 2)
area("contra", (2, 8, 3), (math.radians(-70), 0, math.radians(160)), 400, (0.35, 0.5, 1.0), 3)
for i in range(-2, 3):
    area(f"techo{i}", (i * 4.0, 11, 9), (0, 0, 0), 140, (0.8, 0.88, 1.0), 1.2)

# ---------- Camera: low push-in from the hall towards the suitcase and the board ----------
bpy.ops.object.camera_add()
cam = bpy.context.object
scene.camera = cam
cam.data.lens = 32
cam.data.dof.use_dof = True
cam.data.dof.focus_object = case
cam.data.dof.aperture_fstop = 2.2
target = bpy.data.objects.new("mira", None)
scene.collection.objects.link(target)
track = cam.constraints.new("TRACK_TO")
track.target = target
track.track_axis = "TRACK_NEGATIVE_Z"
track.up_axis = "UP_Y"
for f, cloc, tloc in ((1, (1.3, -6.2, 0.9), (0.1, 6, 2.0)), (FRAMES, (0.35, -2.2, 0.55), (0.0, 7, 2.4))):
    cam.location = cloc
    target.location = tloc
    cam.keyframe_insert("location", frame=f)
    target.keyframe_insert("location", frame=f)
for o in (cam, target):
    for fc in o.animation_data.action.fcurves if hasattr(o.animation_data.action, "fcurves") else []:
        for kp in fc.keyframe_points:
            kp.interpolation = "SINE"

# ---------- Render ----------
engines = {e.identifier for e in bpy.types.RenderSettings.bl_rna.properties["engine"].enum_items}
scene.render.engine = "BLENDER_EEVEE" if "BLENDER_EEVEE" in engines else "BLENDER_EEVEE_NEXT"
scene.render.resolution_x = 1080
scene.render.resolution_y = 1920
scene.render.resolution_percentage = SCALE
scene.render.fps = 30
scene.frame_start = 1
scene.frame_end = FRAMES
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = OUT
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
try:
    scene.eevee.taa_render_samples = 32
    scene.eevee.use_raytracing = True
except AttributeError:
    pass
bpy.ops.wm.save_as_mainfile(filepath=OUT.rstrip("/\\") + ".blend")
bpy.ops.render.render(animation=True)
