# Convert "Sony WH-1000XM4 - Black and brown" (La_Grekula, CC BY 4.0) from FBX to a GLB the app can rig:
# split per side, swivel the cups from flat-folded to wearing position, name the parts for the loader,
# build PBR materials from the supplied textures (downscaled), export, and render a preview.
import bpy, os, bmesh, sys, math, mathutils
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

# 3c. Bend the headband into one smooth arch. The source band is a circle on top with straight vertical slider
# legs (tangent-continuous, but the curvature jumps where the legs meet the circle, which reads as a flat top
# with corners). Remap every band vertex so the band's outer edge follows a single (super)ellipse that is a
# little wider than the hinges at mid-height, like the real XM4's horseshoe, and carry each vertex along with its
# offset from the outer edge so the band keeps its section, thickness and UVs. Hinges, cups and the foot of each
# slider do not move: the remap fades in from the top of the hinge block.
HB_PARTS = ("Slider_", "SliderLogo_", "Headband_")
HB_Z_START = float(os.environ.get("HB_Z_START", 2.45))     # height where the bend starts: the top of the hinge block (below it nothing moves)
HB_RISE = float(os.environ.get("HB_RISE", -0.2))        # apex height change: slightly lower gives one round arc from hinge to hinge, like the XM5 and XM6
HB_BULGE = float(os.environ.get("HB_BULGE", 1.06))       # widest point of the arch relative to its width at HB_Z_START: above 1 the arch narrows again into the hinges and the cups tuck in, like the XM5/XM6
HB_POWER = float(os.environ.get("HB_POWER", 2.0))        # superellipse exponent: 2 is a true ellipse, more is boxier (flatter top), less is pointier
HB_CENTRE_Z = 2.8     # centre of the old circle; the polar frame for the remap

def bend_headband_points(P, z_start=HB_Z_START, rise=HB_RISE, bulge=HB_BULGE, power=HB_POWER, zc=HB_CENTRE_Z):
    """P: (N,3) world positions (x, y left-right, z up) of every band vertex of BOTH sides together (the old outer
    edge is fitted from them). Returns the remapped (N,3) and the in-plane angle (rad) the surface turned by there,
    for rotating normals."""
    import numpy as np
    sg = np.where(P[:, 1] < 0, -1.0, 1.0)
    y = np.abs(P[:, 1]); z = P[:, 2]
    th = np.clip(np.arctan2(z - zc, y), np.radians(-24), np.pi / 2); r = np.hypot(y, z - zc)
    # Old outer edge as a smooth function of the ray angle: bin maxima, then a low-order fit.
    edges = np.radians(np.arange(-25, 92, 2.0)); mids = (edges[:-1] + edges[1:]) / 2
    idx = np.digitize(th, edges) - 1
    rmax = np.array([r[idx == i].max() if np.any(idx == i) else np.nan for i in range(len(mids))])
    ok = ~np.isnan(rmax)
    r_old = np.polynomial.Polynomial.fit(mids[ok], rmax[ok], 5)
    th0 = np.arctan2(z_start - zc, 2.0)
    th0 = np.arctan2(z_start - zc, float(r_old(th0)) * np.cos(th0))                         # ray through the edge at z_start
    a = float(r_old(th0)) * np.cos(th0)                                                      # edge half-width there
    top = float(r_old(np.pi / 2)) + zc + rise                                                # new apex height
    # New outer edge: a superellipse through (a, z_start) and the apex, widest (a * bulge) at its own centre height.
    A = a * bulge
    q = (1 - bulge ** -power) ** (1 / power)
    zc2 = (z_start + q * top) / (1 + q); B = top - zc2
    ph = np.linspace(-np.pi / 2, np.pi / 2, 8000)
    ey = A * np.cos(ph) ** (2 / power); ez = zc2 + B * np.sign(ph) * np.abs(np.sin(ph)) ** (2 / power)
    keep = ez >= z_start - 1e-6; ey, ez = ey[keep], ez[keep]
    ray = np.arctan2(ez - zc, ey)
    o = np.argsort(ray); ray, ey, ez = ray[o], ey[o], ez[o]
    ty = np.gradient(ey); tz = np.gradient(ez); tl = np.hypot(ty, tz); ty, tz = ty / tl, tz / tl
    ny_, nz_ = -tz, ty                                       # a normal; flip each to point towards the arch centre
    flip = np.where(ny_ * (0 - ey) + nz_ * (zc2 - ez) < 0, -1.0, 1.0)
    ny_, nz_ = ny_ * flip, nz_ * flip
    Pn = lambda t: (np.interp(t, ray, ey), np.interp(t, ray, ez), np.interp(t, ray, ny_), np.interp(t, ray, nz_))
    # Edge tangent angle old vs new, to turn the normals the same amount.
    tt = np.linspace(-0.4, np.pi / 2, 600); oy = r_old(tt) * np.cos(tt); oz = zc + r_old(tt) * np.sin(tt)
    old_ang = lambda t: np.interp(t, tt, np.arctan2(np.gradient(oz), np.gradient(oy)))
    new_ang = lambda t: np.interp(t, ray, np.arctan2(tz, ty))
    d = r_old(th) - r                                         # how far in from the old outer edge
    ey_, ez_, ny0, nz0 = Pn(th)
    y_new = ey_ + d * ny0; z_new = ez_ + d * nz0
    # Inward tilt: where the arch meets the hinge (its lowest point) it is already heading in towards the head.
    # Everything below that point (slider foot, hinge, cup) swings in by the same angle about it, so the
    # curve carries on into the cups like the XM5/XM6 instead of turning a corner into straight legs.
    k = min(40, len(ey) - 1)
    vy, vz = ey[0] - ey[k], ez[0] - ez[k]                     # downward tangent at the bottom of the arch
    tilt = float(np.arctan2(-vy, -vz))                        # > 0: heading inwards
    pivot = (float(ey[0]), float(ez[0]))
    above = th > th0
    # Below the pivot: rigid rotation by -tilt in the |y|-z plane (see bend_headband for the sign).
    c, s = np.cos(-tilt), np.sin(-tilt)
    dy, dz = y - pivot[0], z - pivot[1]
    y_low = pivot[0] + dy * c - dz * s; z_low = pivot[1] + dy * s + dz * c
    y2 = np.where(above, y_new, y_low); z2 = np.where(above, z_new, z_low)
    dang = new_ang(th) - old_ang(th)
    turn = np.where(above, (dang + np.pi) % (2 * np.pi) - np.pi, -tilt)
    out = P.copy(); out[:, 1] = sg * y2; out[:, 2] = z2
    return out, turn, sg, tilt, pivot

def bend_headband():
    import numpy as np
    parts = [o for o in scene.objects if o.type == 'MESH' and o.name.startswith(HB_PARTS)]
    for o in parts:
        assert o.matrix_world == mathutils.Matrix.Identity(4), f"{o.name} has a transform"
    cos = [np.empty(len(o.data.vertices) * 3) for o in parts]
    for o, c in zip(parts, cos): o.data.vertices.foreach_get("co", c)
    P = np.vstack([c.reshape(-1, 3) for c in cos])
    N, turn, sg, tilt, pivot = bend_headband_points(P)
    print(f"headband bend: moved up to {np.abs(N - P).max(axis=0).round(3)} (x, y, z), {len(parts)} parts, {len(P)} vertices; cups tilt in {math.degrees(tilt):.1f} deg")
    # Swing every other part (hinges, cups, pads) of each side in about the pivot, matching the band's foot.
    for o in scene.objects:
        if o.type != 'MESH' or o.name.startswith(HB_PARTS): continue
        side = 1.0 if bbox_centre([o]).y > 0 else -1.0
        T = (mathutils.Matrix.Translation((0, side * pivot[0], pivot[1])) @ mathutils.Matrix.Rotation(-tilt * side, 4, 'X')
             @ mathutils.Matrix.Translation((0, -side * pivot[0], -pivot[1])))
        o.data.transform(o.matrix_world.inverted() @ T @ o.matrix_world); o.data.update()
    at = 0
    for o in parts:
        n = len(o.data.vertices); sl = slice(at, at + n); at += n
        o.data.vertices.foreach_set("co", N[sl].reshape(-1))
        if o.data.has_custom_normals:
            # Turn the stored normals by how much the band's surface turned in the front plane, so shading follows.
            nrm = np.empty(len(o.data.loops) * 3); o.data.corner_normals.foreach_get("vector", nrm)
            nrm = nrm.reshape(-1, 3)
            vi = np.empty(len(o.data.loops), dtype=np.int32); o.data.loops.foreach_get("vertex_index", vi)
            c, sn = np.cos(turn[sl][vi]), np.sin(turn[sl][vi]); ys = nrm[:, 1] * sg[sl][vi]
            ny = ys * c - nrm[:, 2] * sn; nz = ys * sn + nrm[:, 2] * c
            nrm[:, 1] = ny * sg[sl][vi]; nrm[:, 2] = nz
            o.data.normals_split_custom_set(nrm.tolist())
        o.data.update()
bend_headband()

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

# 6. Preview render.  Use the discrete NVIDIA renderer so build previews match
# the review renders; OPTIX is preferable, with CUDA retained for older drivers.
prefs = bpy.context.preferences.addons['cycles'].preferences
try:
    prefs.compute_device_type = 'OPTIX'
    prefs.get_devices()
    devices = [d for d in prefs.devices if d.type == 'OPTIX']
except Exception:
    prefs.compute_device_type = 'CUDA'
    prefs.get_devices()
    devices = [d for d in prefs.devices if d.type == 'CUDA']
for d in prefs.devices:
    d.use = d in devices
print("Cycles GPU devices:", [d.name for d in devices])
scene.render.engine = 'CYCLES'
scene.cycles.device = 'GPU'
scene.cycles.samples = 64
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
