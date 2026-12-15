# Convert "Sony WH-1000XM4 - Black and brown" (La_Grekula, CC BY 4.0) from FBX to a GLB the app can rig:
# split per side, swivel the cups from flat-folded to wearing position, name the parts for the loader,
# build PBR materials from the supplied textures (downscaled), export, and render a preview.
import bpy, bmesh, sys, os, math, mathutils
argv = sys.argv[sys.argv.index("--") + 1:]
SRC, TEXDIR, OUT, PREVIEW = argv
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=SRC)
scene = bpy.context.scene

def apply_all():
    for o in scene.objects:
        o.select_set(o.type == 'MESH')
    bpy.context.view_layer.objects.active = next(o for o in scene.objects if o.type == 'MESH')
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
apply_all()

ROLE = [("hörluror", "OuterCup"), ("touchpaddd v.002", "OuterCupFace"), ("kuuloke sanka", "Yoke"),
        ("plushy", "EarPuff"), ("touchpaddd v.003", "InnerCup"), ("pää sannka", "Headband"),
        ("logo nimi", "SliderLogo"), ("saranat", "HingesBlock"), ("sanka", "Slider")]
for o in scene.objects:
    if o.type == 'MESH':
        o["role"] = next((r for key, r in ROLE if o.name.lower().startswith(key)), "Other")

# 1. Split anything spanning both sides into loose parts.
for o in [o for o in scene.objects if o.type == 'MESH' and o.dimensions.y > 3]:
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')

def centre(o):
    vs = [o.matrix_world @ v.co for v in o.data.vertices]
    return sum(vs, mathutils.Vector()) / len(vs)

# 2. Name every part for the app's loader; side by the sign of Y (-Y is the wearer's left).
cup_parts = {"OuterCup", "OuterCupFace", "Yoke", "EarPuff", "InnerCup"}
counts = {}
for o in list(scene.objects):
    if o.type != 'MESH': continue
    role = o["role"]
    c = centre(o)
    side = "L" if c.y < 0 else "R"
    if role.startswith("Headband"): side = "C"
    if role == "OuterCup" and len(o.data.vertices) < 10000: role = "OuterCupTrim"
    k = f"{role}_{side}"
    counts[k] = counts.get(k, 0) + 1
    o.name = k if counts[k] == 1 else f"{k}{counts[k]}"
    o["side"] = side

# 3. Swivel each cup assembly 90 degrees about the vertical axis through its hinge, pads facing inward.
for side, sgn in (("L", -1), ("R", 1)):
    hinge = next(o for o in scene.objects if o.name.startswith(f"HingesBlock_{side}"))
    p = centre(hinge)
    ang = -sgn * math.pi / 2  # R (+Y): +X -> -Y ; L (-Y): +X -> +Y
    T = mathutils.Matrix.Translation(p) @ mathutils.Matrix.Rotation(ang, 4, 'Z') @ mathutils.Matrix.Translation(-p)
    for o in scene.objects:
        if o.type == 'MESH' and o.get("side") == side and any(o.name.startswith(r) for r in cup_parts):
            o.data.transform(T)
            o.data.update()

# 3b. The source has the cups tilted in their own plane (the folded pose), which after the swivel leaves each
# cup hanging forward of its arm. Tilt each cup about the left-right axis through its hinge so its centre
# lies on the line of the headband arm, as on the real headset.
def bbox_centre(objs):
    vs = [o.matrix_world @ v.co for o in objs for v in o.data.vertices]
    mn = mathutils.Vector([min(v[i] for v in vs) for i in range(3)]); mx = mathutils.Vector([max(v[i] for v in vs) for i in range(3)])
    return (mn + mx) / 2
top = bbox_centre([o for o in scene.objects if o.type == 'MESH' and o.name.startswith("Headband_C")])
for side in ("L", "R"):
    hinge = bbox_centre([next(o for o in scene.objects if o.name.startswith(f"HingesBlock_{side}"))])
    cups = [o for o in scene.objects if o.type == 'MESH' and o.get("side") == side and any(o.name.startswith(r) for r in cup_parts)]
    cup = bbox_centre([o for o in cups if o.name.startswith("OuterCup_")])
    want = math.atan2(hinge.x - top.x, hinge.z - top.z)        # direction of the arm, top to hinge (XZ plane)
    have = math.atan2(cup.x - hinge.x, cup.z - hinge.z)        # direction hinge to cup centre
    ang = want - have
    # Rotation about Y by +a maps (x, z) -> (x cos a + z sin a, -x sin a + z cos a), i.e. the XZ angle atan2(x, z) grows by a.
    T = mathutils.Matrix.Translation(hinge) @ mathutils.Matrix.Rotation(ang, 4, 'Y') @ mathutils.Matrix.Translation(-hinge)
    for o in cups:
        o.data.transform(T); o.data.update()
    print(f"cup {side}: tilted {math.degrees(ang):.1f} deg onto the arm line")

# 4. Materials from the textures (downscaled to keep the file small).
def img(name, colour, size=1024):
    im = bpy.data.images.load(os.path.join(TEXDIR, name))
    if max(im.size) > size:
        im.scale(size, int(size * im.size[1] / im.size[0]))
    im.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'
    return im

def material(name, base=None, base_rgb=None, rough=None, normal=None, rough_val=0.6, uv_scale=1.0, nstrength=1.0):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs[0], out.inputs[0])
    vec = None
    if uv_scale != 1.0:
        tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
        mp.inputs['Scale'].default_value = (uv_scale, uv_scale, 1)
        nt.links.new(tc.outputs['UV'], mp.inputs['Vector']); vec = mp.outputs['Vector']
    def tex(im):
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = im
        if vec is not None: nt.links.new(vec, t.inputs['Vector'])
        return t
    if base: nt.links.new(tex(base).outputs['Color'], bsdf.inputs['Base Color'])
    elif base_rgb: bsdf.inputs['Base Color'].default_value = (*base_rgb, 1)
    if rough: nt.links.new(tex(rough).outputs['Color'], bsdf.inputs['Roughness'])
    else: bsdf.inputs['Roughness'].default_value = rough_val
    if normal:
        nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = nstrength
        nt.links.new(tex(normal).outputs['Color'], nm.inputs['Color']); nt.links.new(nm.outputs['Normal'], bsdf.inputs['Normal'])
    return m

# The supplied plastic maps don't line up with these UVs (they print a square pattern); the real thing is
# plain satin-black plastic, so it gets a clean material.
plastic = material("plastic", base_rgb=(0.016, 0.016, 0.018), rough_val=0.42)
leather = material("leather", base=img("Leather028_2K_Color.jpg", True), rough=img("Leather028_2K_roughnes.jpg", False), normal=img("Leather028_2K_Normal.jpg", False))
# The fabric's normal map doesn't match its UVs either (it shows blotches through the pads): plain dark fabric.
cloth = material("cloth", base_rgb=(0.012, 0.012, 0.014), rough_val=0.92)
for o in scene.objects:
    if o.type != 'MESH' or not o.material_slots: continue
    for s in o.material_slots:
        n = (s.material.name if s.material else "").lower()
        s.material = leather if "leather" in n else cloth if "cloth" in n else plastic
print("UV layers:", {o.name: len(o.data.uv_layers) for o in scene.objects if o.type == 'MESH'})
print("Parts:", sorted(o.name for o in scene.objects if o.type == 'MESH'))

# 5. Export.
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', use_selection=False, export_apply=True,
                          export_image_format='AUTO', export_jpeg_quality=85, export_yup=True)
print("Exported", OUT, os.path.getsize(OUT))

# 6. Preview render (Eevee, studio light).
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x, scene.render.resolution_y = 1000, 900
world = bpy.data.worlds.new("w"); scene.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.55, 0.57, 0.6, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.9
sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", 'SUN')); sun.data.energy = 3.5
sun.rotation_euler = (math.radians(50), math.radians(10), math.radians(-40)); scene.collection.objects.link(sun)
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); scene.collection.objects.link(cam); scene.camera = cam
objs = [o for o in scene.objects if o.type == 'MESH']
bb = [o.matrix_world @ mathutils.Vector(c) for o in objs for c in o.bound_box]
mn = mathutils.Vector((min(p.x for p in bb), min(p.y for p in bb), min(p.z for p in bb)))
mx = mathutils.Vector((max(p.x for p in bb), max(p.y for p in bb), max(p.z for p in bb)))
ctr = (mn + mx) / 2; R = (mx - mn).length
print("bounds", tuple(round(a, 2) for a in mn), tuple(round(a, 2) for a in mx))
for tag, d in (("front", (-1, 0.0, 0.15)), ("iso", (-1, 0.8, 0.45)), ("back", (1, -0.5, 0.3))):
    dv = mathutils.Vector(d).normalized()
    cam.location = ctr + dv * R * 1.25
    cam.rotation_euler = (ctr - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = f"{PREVIEW}_{tag}.png"
    bpy.ops.render.render(write_still=True)
