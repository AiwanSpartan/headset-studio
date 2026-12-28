# Refine the converted "Sony WH-1000XM4 - Black and brown" (La_Grekula, CC BY 4.0) against photos of the real headset.
# Keeps its cups, face plates, pads and leather. Replaces the squashed headband, jagged sliders and square stubs with a
# padded arch, solid arms and a yoke that flares into a plate wrapped over each cup; adds the copper lettering and
# microphone slot, buttons and ports. Run: blender -b --factory-startup -P refine_xm4.py -- <in.glb> <out.glb>
import bpy, bmesh, sys, os, math
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

SRC, OUT = sys.argv[sys.argv.index("--") + 1:][:2]
# Blender axes: x front-back, y left-right, z up. Sizes below were read off front and side photos.
A, B, ZC = 1.95, 2.20, 2.05            # the arch's outer edge: half width, height, centre
SEAM = math.radians(1.8)               # where the arm meets the yoke (angles run from the arm, 0, to the top, 90)
PLATE, PAD = math.radians(43.5), math.radians(49.5)   # arm | plain end plate | padded top
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)
ob = {o.name: o for o in bpy.data.objects if o.type == "MESH"}
smooth = lambda x: (lambda t: t * t * (3 - 2 * t))(np.clip(x, 0, 1))
def get(o):
    a = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get("co", a); return a.reshape(-1, 3)
def put(o, a):
    o.data.vertices.foreach_set("co", np.asarray(a, dtype=np.float32).reshape(-1)); o.data.update()
def only(o):
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
def plain(name, rgb, rough, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal; return m
def add(name, verts, faces, mat, normals=None, weld=0):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, v)) for v in verts], [], faces); me.materials.append(mat)
    if normals is None:
        bm = bmesh.new(); bm.from_mesh(me)
        if weld: bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=weld)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); ob[name] = o
    if normals is not None:
        me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); me.normals_split_custom_set_from_vertices([tuple(map(float, v)) for v in normals])
    else:
        only(o); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40))
    return o
for o in ob.values():
    o.data.transform(o.matrix_world); o.matrix_world = Matrix()
M = {"plastic": ob["Yoke_L"].data.materials[0], "leather": ob["EarPuff_L"].data.materials[0], "port": plain("ports", (.003, .003, .003), .8),
     "lamp": plain("lamp", (.05, .05, .055), .35), "copper": plain("copper", (.50, .20, .095), .38, .75)}
for n in [n for n in ob if n.startswith(("Headband", "Hinges", "Slider", "OuterCupTrim"))]: bpy.data.objects.remove(ob.pop(n))
line_x = lambda z: -0.63 + 0.12 * (z - 0.82)       # the headband stands in the slightly tilted plane through both cups

# ---- the headband: every piece follows one ellipse ----------------------------------------------------------
def edge(p):
    P = np.array([A * math.cos(p), ZC + B * math.sin(p)]); t = np.array([-A * math.sin(p), B * math.cos(p)]); t /= np.linalg.norm(t)
    return P, t, np.array([-t[1], t[0]])
def sweep(name, p0, p1, width, thick, lift, mat, full=3.2, bevel=0.007, rings=60, seg=72, uv=None, seam=0.0):
    ps = list(np.linspace(p0, p1, rings)); ends = [(0.0, bevel), (0.3, bevel * .29), (1.0, 0.0)]
    dp = lambda d, p: d / math.hypot(A * math.sin(p), B * math.cos(p))
    rows = [(p0 + dp(bevel * a, p0), b) for a, b in ends] + [(p, 0) for p in ps[1:-1]] + [(p1 - dp(bevel * a, p1), b) for a, b in ends[::-1]]
    V, along, last, dist = [], [], None, 0.0
    for p, inset in rows:
        P, t, n = edge(p); w, th = width(p) / 2 - inset, thick(p) / 2 - inset; mid = P + n * (thick(p) / 2 - lift(p))
        if last is not None: dist += np.linalg.norm(mid - last)
        last = mid; along.append(dist)
        for k in range(seg):
            a = 2 * math.pi * k / seg; c, s = math.cos(a), math.sin(a)
            X = math.copysign(abs(c) ** (2 / full), c); Y = math.copysign(abs(s) ** (2 / full), s)
            if seam: g = 1 - seam * math.exp(-((Y + 0.42) / 0.05) ** 2) * (abs(X) > .5); X *= g
            q = mid + n * Y * th; V.append((line_x(q[1]) + X * w, q[0], q[1]))
    F = [(i * seg + k, i * seg + (k + 1) % seg, (i + 1) * seg + (k + 1) % seg, (i + 1) * seg + k) for i in range(len(rows) - 1) for k in range(seg)]
    F += [tuple(range(seg - 1, -1, -1)), tuple((len(rows) - 1) * seg + k for k in range(seg))]
    o = add(name, V, F, mat)
    if uv:
        me = o.data; L = me.uv_layers.new(name="UVMap"); per = 2 * (width(math.pi / 2) + thick(math.pi / 2))
        for f in me.polygons:
            ks = [me.loops[l].vertex_index % seg for l in f.loop_indices]; wrap = max(ks) - min(ks) > seg // 2
            for l, k in zip(f.loop_indices, ks): L.data[l].uv = (along[me.loops[l].vertex_index // seg] * uv, (k + (seg if wrap and k == 0 else 0)) / seg * per * uv)
    return o
def mirrored(name, of):
    me = ob[of].data.copy(); me.transform(Matrix.Scale(-1, 4, (0, 1, 0))); me.flip_normals()
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); ob[name] = o
low = lambda p: min(p, math.pi - p)
W = lambda p: 0.61 - 0.06 * float(smooth(low(p) / PAD)); T = lambda p: 0.285 - 0.02 * float(smooth(low(p) / PAD))
puff = lambda p: math.sin(math.pi * float(np.clip((p - PAD) / (math.pi - 2 * PAD), 0, 1)))
g = 0.007
sweep("Slider_R", SEAM + g / 2, PLATE - g / 2, W, T, lambda p: 0, M["plastic"], rings=56); mirrored("Slider_L", "Slider_R")
sweep("SliderEnd_R", PLATE + g / 2, PAD, lambda p: W(p) + .014, lambda p: T(p) + .014, lambda p: .007, M["plastic"], rings=14); mirrored("SliderEnd_L", "SliderEnd_R")
sweep("SliderCore_R", SEAM - 0.05, PAD + .05, lambda p: W(p) - .04, lambda p: T(p) - .04, lambda p: -.02, M["port"], rings=40); mirrored("SliderCore_L", "SliderCore_R")
sweep("Headband_C", PAD + g / 2, math.pi - PAD - g / 2, lambda p: W(p) + .012 + .035 * min(1, 3 * puff(p)), lambda p: T(p) + .012 + .225 * puff(p) ** 0.9,
      lambda p: .006 + .022 * min(1, 3 * puff(p)), M["leather"], full=2.6, bevel=0.035, rings=130, seg=112, uv=1.0, seam=0.035)

# ---- surfaces from a distance field: used where the yoke flows into the cup -----------------------------------
def nets(f, lo, hi, h):
    n = np.ceil((np.array(hi) - lo) / h).astype(int) + 1; ax = [lo[i] + h * np.arange(n[i]) for i in range(3)]
    G = np.stack(np.meshgrid(*ax, indexing="ij"), -1); D = f(G.reshape(-1, 3)).reshape(n)
    c = D[:-1, :-1, :-1].shape; acc = np.zeros((*c, 3)); cnt = np.zeros(c); quads = []; s = D < 0
    def cut(axis):
        a = [slice(None)] * 3; b = [slice(None)] * 3; a[axis] = slice(0, -1); b[axis] = slice(1, None); return tuple(a), tuple(b)
    for ax_ in range(3):
        a, b = cut(ax_); X = np.argwhere(s[a] != s[b]); ii = tuple(X.T); da, db = D[a][ii], D[b][ii]; t = da / (da - db)
        P = np.array(lo) + X * h; P[:, ax_] += t * h; u, v = [(1, 2), (2, 0), (0, 1)][ax_]; corner = []
        for du, dv in ((0, 0), (1, 0), (1, 1), (0, 1)):
            C = X.copy(); C[:, u] -= du; C[:, v] -= dv; corner.append(C)
        ok = np.all([np.all((C >= 0) & (C < np.array(c)), axis=1) for C in corner], axis=0)
        for C in corner:
            k = np.all((C >= 0) & (C < np.array(c)), axis=1); np.add.at(acc, tuple(C[k].T), P[k]); np.add.at(cnt, tuple(C[k].T), 1)
        q = np.stack([np.ravel_multi_index(tuple(C[ok].T), c) for C in corner], 1); inn = da[ok] < 0; q[~inn] = q[~inn][:, ::-1]; quads.append(q)
    q = np.vstack(quads); ids = np.unique(q); P = (acc.reshape(-1, 3)[ids] / cnt.reshape(-1)[ids][:, None])
    def grad(P, e=2e-3): return np.stack([(f(P + np.eye(3)[i] * e) - f(P - np.eye(3)[i] * e)) / (2 * e) for i in range(3)], 1)
    for _ in range(3): N = grad(P); d = f(P); st = np.clip(d / np.maximum((N ** 2).sum(1), .2), -h / 2, h / 2); P = P - N * st[:, None]
    N = grad(P); N /= np.linalg.norm(N, axis=1)[:, None] + 1e-9
    return P, [tuple(map(int, r)) for r in np.searchsorted(ids, q)], N
smin = lambda a, b, k: np.minimum(a, b) - np.maximum(k - np.abs(a - b), 0) ** 2 / (4 * k)
smax = lambda a, b, k: -smin(-a, -b, k)

# ---- each cup -------------------------------------------------------------------------------------------------
TH = np.radians(np.arange(0, 360, 4.0)); PH = np.radians(np.arange(-14, 90.1, 1.5))
def harm(t, k=6): return np.stack([np.ones_like(t)] + [f(i * t) for i in range(1, k + 1) for f in (np.cos, np.sin)], axis=-1)
def cup(side, s):
    face = ob[f"OuterCupFace_{side}"]; F = get(face); c = F.mean(0); vt = np.linalg.svd(F - c, full_matrices=False)[2]
    n = vt[2] * np.sign(vt[2][1] * s); u = vt[0] * np.sign(vt[0][2]); v = np.cross(n, u); R = np.stack([u, v, n]); o0 = c - 0.45 * n
    loc = lambda P: (np.asarray(P) - o0) @ R.T; world = lambda Q: np.asarray(Q) @ R + o0
    outer, yoke = ob[f"OuterCup_{side}"], ob[f"Yoke_{side}"]
    tree = lambda o: BVHTree.FromPolygons(loc(get(o)).tolist(), [tuple(p.vertices) for p in o.data.polygons])
    trees = [tree(o) for o in (outer, yoke, face)]
    R0 = np.full((len(PH), len(TH)), np.nan)
    for i, ph in enumerate(PH):
        for j, th in enumerate(TH):
            d = Vector((math.cos(ph) * math.cos(th), math.cos(ph) * math.sin(th), math.sin(ph))); hs = [t.ray_cast(d * 4, -d)[3] for t in trees]; hs = [4 - h for h in hs if h is not None]
            if hs and max(hs) > .4: R0[i, j] = max(hs)
    H = harm(TH); coef = []                           # the cup's surface without the square stub and the narrow seams
    for row in R0:
        ok = np.isfinite(row)
        if ok.sum() < 60: coef.append(None); continue
        for _ in range(10):
            k = np.linalg.lstsq(H[ok], row[ok], rcond=None)[0]; e = row - H @ k; ok2 = np.isfinite(row) & (np.abs(e) < 0.02); ok = ok2 if ok2.sum() > 45 else np.isfinite(row) & (e < 0.05)
        coef.append(k)
    first = next(i for i, k in enumerate(coef) if k is not None); coef = np.array([k if k is not None else coef[first] for k in coef])
    ker = np.exp(-0.5 * (np.arange(-3, 4) / 1.1) ** 2); ker /= ker.sum(); coef = np.stack([np.convolve(np.pad(coef[:, j], 3, mode="edge"), ker, "valid") for j in range(coef.shape[1])], 1)
    def surf(Q):
        r = np.linalg.norm(Q, axis=1); th = np.arctan2(Q[:, 1], Q[:, 0]); ph = np.arcsin(np.clip(Q[:, 2] / np.maximum(r, 1e-6), -1, 1))
        f = np.clip((ph - PH[0]) / (PH[1] - PH[0]), 0, len(PH) - 1.001); i = f.astype(int); f = (f - i)[:, None]
        return r, th, ph, (harm(th) * (coef[i] * (1 - f) + coef[i + 1] * f)).sum(1)
    # The ring-shaped gap round the face plate: its radius, and the angle at which the surface reaches it.
    q = loc(F); t = np.arctan2(q[:, 1], q[:, 0]); rad = np.hypot(q[:, 0], q[:, 1])
    ringc = np.linalg.lstsq(H, np.array([rad[np.abs((t - x + np.pi) % (2 * np.pi) - np.pi) < 0.06].max() for x in TH]), rcond=None)[0]
    grid = np.radians(np.arange(6, 60, 0.25)); phr = []
    for x in TH:
        rs = surf(np.stack([np.cos(grid) * math.cos(x), np.cos(grid) * math.sin(x), np.sin(grid)], 1))[3] * np.cos(grid); phr.append(np.interp(-(harm(np.array([x]))[0] @ ringc), -rs, grid))
    ringp = np.linalg.lstsq(H, np.array(phr), rcond=None)[0]
    upv = np.array([0.12, 0, 1.0]) @ R.T; tup = math.atan2(upv[1], upv[0])
    # Where the original's yoke plate lies on the cup.
    r, th, ph, r0 = surf(loc(get(yoke))); on = np.abs(r - r0) < 0.03; t1, t2 = np.percentile(th[on], (0.3, 99.7)); p1, p2 = np.percentile(ph[on], (1, 99))
    print(side, "plate: round %.0f..%.0f, across %.0f..%.0f deg" % tuple(np.degrees((t1, t2, p1, p2))))
    seam_z = ZC + B * math.sin(SEAM)
    end = edge(SEAM)[0]; top_c = np.array([end[0] - T(SEAM) / 2, seam_z])                      # the arm's middle at the seam
    dip = loc([[line_x(1.62), s * (top_c[0] - 0.07), 1.62]])[0]
    def neck(P):                                       # a short, widening post under the arm; P in world axes
        k = np.clip((seam_z - P[:, 2]) / 0.5, -0.2, 1); w = W(SEAM) / 2 + 0.13 * np.clip(k, 0, 1) ** 1.6; t = T(SEAM) / 2 + 0.05 * np.clip(k, 0, 1)
        X = np.abs(P[:, 0] - line_x(P[:, 2])); Y = np.abs(s * P[:, 1] - (top_c[0] - 0.09 * np.clip(k, 0, 1) ** 1.5)); m = 3.2
        d = ((X / w) ** m + (Y / t) ** m) ** (1 / m); d = (d - 1) * np.minimum(w, t)
        return smax(d, seam_z - 0.5 - P[:, 2], 0.05)
    def field(Q):
        r, th, ph, r0 = surf(Q); h = r - r0; a = (t2 - t1) / 2 * 1.02; C = 0.13
        turn = (th - tup + np.pi) % (2 * np.pi) - np.pi; lo_ = p1 - 0.15 * np.exp(-(turn / 0.55) ** 2); inner = harm(th) @ ringp   # wider towards the pad under the arm
        ex = np.abs(th - (t1 + t2) / 2) * 1.02 - a + C; ey = (lo_ - ph) * 1.02 + C
        reg = np.hypot(np.maximum(ex, 0), np.maximum(ey, 0)) + np.minimum(np.maximum(ex, ey), 0) - C
        plate = smax(smax(h - 0.016, -(h + 0.07), 0.01), reg, 0.022)
        P = world(Q); d = smin(plate, neck(P), 0.20)
        d = smin(d, h + 0.006, 0.05)                   # and a soft fillet onto the cup itself
        d = smax(d, (ph - inner) * 0.95 + 0.018, 0.024)  # it stops cleanly at the ring round the face
        return smax(d, P[:, 2] - (seam_z - g / 2), 0.012)
    q = loc(get(yoke)); lo = q.min(0) - 0.08; hi = q.max(0) + 0.08
    P, faces, N = nets(field, lo, hi, 0.0145)
    r, _, _, r0 = surf(P); keep = r - r0 > -0.004; faces = [f for f in faces if keep[list(f)].any()]    # what lies inside the cup isn't seen
    used = np.unique(np.array(faces)); P, N = P[used], N[used]; faces = [tuple(map(int, f)) for f in np.searchsorted(used, np.array(faces))]
    bpy.data.objects.remove(ob.pop(f"Yoke_{side}")); add(f"YokePlate_{side}", world(P), faces, M["plastic"], normals=N @ R)
    # The cup itself, redrawn on a clean grid from its measured surface, with the ring-shaped gap round the face.
    for k in ("OuterCup", "OuterCupFace"): bpy.data.objects.remove(ob.pop(f"{k}_{side}"))
    fine = np.radians(np.minimum(np.arange(-13.5, 90.01, 0.15), 90)); near = np.array([0, .004, .008, .012, .017, .024, .034, .05]); V = []; cols = np.radians(np.arange(0, 360, 1.8))
    for t in cols:
        d3 = np.stack([np.cos(fine) * math.cos(t), np.cos(fine) * math.sin(t), np.sin(fine)], 1); r = surf(d3)[3]
        Pm = np.stack([r * np.cos(fine), r * np.sin(fine)], 1); Pm[:, 1] += 0.03 * np.clip(1 - (Pm[:, 0] / .6) ** 2, 0, 1)
        arc = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Pm, axis=0), axis=1))]; ip = lambda x: np.array([np.interp(x, arc, Pm[:, 0]), np.interp(x, arc, Pm[:, 1])])
        up_ = fine > math.radians(5); ring = np.interp(-(harm(np.array([t]))[0] @ ringc), -Pm[up_, 0], arc[up_]); s0 = np.interp(-0.215, Pm[:, 1], arc)
        rows = np.r_[np.linspace(s0, ring - near[-1], 34)[:-1], ring - near[::-1], ring + near[1:], np.linspace(ring + near[-1], arc[-1], 44)[1:]]
        for x in rows:
            p = ip(x); d = ip(x + 3e-3) - ip(x - 3e-3); d /= np.linalg.norm(d) + 1e-12
            p = p - np.array([d[1], -d[0]]) * 0.045 * math.exp(-((x - ring) / .012) ** 4); V.append((p[0] * math.cos(t), p[0] * math.sin(t), p[1]))
        e = V[-len(rows)]
        for f, dz in ((.985, -.012), (.95, -.02), (.72, -.02)): V.append((e[0] * f, e[1] * f, e[2] + dz))
    nr, nc = len(rows), len(cols); n1 = nr + 3; od = [nr + 2, nr + 1, nr] + list(range(nr))
    fs = [(j * n1 + od[i], ((j + 1) % nc) * n1 + od[i], ((j + 1) % nc) * n1 + od[i + 1], j * n1 + od[i + 1]) for j in range(nc) for i in range(n1 - 1)]
    add(f"OuterCup_{side}", world(V), fs, M["plastic"], weld=1e-4)
    # Real pads are deep: stretch them towards the head.
    pad = ob[f"EarPuff_{side}"]; q = loc(get(pad)); top = q[:, 2].max(); q[:, 2] = top + 0.06 + (q[:, 2] - top) * 1.65; put(pad, world(q)); only(pad); bpy.ops.object.shade_smooth()
    solid = [tree(ob[k + side]) for k in ("OuterCup_", "YokePlate_")]
    def hit(o, d):
        best = None
        for t in solid:
            p, nn, _, dist = t.ray_cast(Vector(o), Vector(d).normalized())
            if p is not None and (best is None or dist < best[2]): best = (np.array(p), np.array(nn), dist)
        return best
    def pill(name, centre, nrm, al, la, wi, layers, mat, dish=None):
        nrm = nrm / np.linalg.norm(nrm); al = al - nrm * al.dot(nrm); al /= np.linalg.norm(al); ac = np.cross(nrm, al); K = 40; V = []
        for f, h in layers:
            for k in range(K):
                x = 2 * math.pi * k / K; V.append(centre + nrm * h + al * (math.cos(x) * (wi / 2 + f) + math.copysign(la - wi, math.cos(x)) / 2) + ac * math.sin(x) * (wi / 2 + f))
        n_ = len(layers); fs = [(i * K + k, i * K + (k + 1) % K, (i + 1) * K + (k + 1) % K, (i + 1) * K + k) for i in range(n_ - 1) for k in range(K)] + [tuple((n_ - 1) * K + k for k in range(K))]
        add(name, world(V), fs, mat)
    up = np.array([0.12, 0, 1.0]) @ R.T; tu = math.atan2(up[1], up[0]); around = np.array([-math.sin(tu), math.cos(tu), 0])
    # Copper-ringed microphone slot between the yoke and the face plate.
    P0 = np.array([math.cos(tu), math.sin(tu), 0]) * 0.765; h0 = hit(P0 + [0, 0, 3], (0, 0, -1)); nn = h0[1] * np.sign(h0[1][2])
    pill(f"HoleRim_{side}", h0[0], nn, around, .215, .078, [(0, -.02), (0, .010), (-.004, .014), (-.012, .014), (-.016, .010), (-.018, -.004)], M["copper"])
    pill(f"Hole_{side}", h0[0], nn, around, .180, .044, [(0, -.02), (0, .002)], M["port"])
    rear = -1 if side == "L" else 1
    def wall(deg, z): t = rear * math.radians(deg); d = np.array([math.cos(t), math.sin(t), 0]); h = hit(d * 3 + [0, 0, z], -d); return h[0], h[1] * np.sign(h[1].dot(d)), np.array([-math.sin(t), math.cos(t), 0])
    knob = [(0, -.03), (0, .010), (-.004, .017), (-.012, .021)]; hole = [(0, -.02), (0, .005), (-.004, .007)]
    if side == "L":
        for nm, deg in (("Button_L", 112), ("Button_L2", 131)): p, nn, al = wall(deg, -.10); pill(nm, p, nn, al, .21, .08, knob, M["plastic"])
        p, nn, al = wall(144, -.10); pill("Lamp_L", p, nn, al, .032, .03, [(0, -.02), (0, .006), (-.004, .009)], M["lamp"])
        p, nn, al = wall(160, -.10); pill("Jack_L", p, nn, al, .096, .094, hole, M["port"])
    else:
        p, nn, al = wall(152, -.10); pill("Jack_R", p, nn, al, .19, .072, hole, M["port"])
    # Copper lettering on the yoke, wrapped onto its surface.
    cu = bpy.data.curves.new("t", "FONT"); cu.body = "SONY"; cu.font = bpy.data.fonts.load(FONT); cu.size = 1; cu.resolution_u = 6
    to = bpy.data.objects.new("t", cu); bpy.context.scene.collection.objects.link(to); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(to); bpy.data.objects.remove(to)
    bm = bmesh.new(); bm.from_mesh(me)
    for _ in range(3): bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .12], cuts=1, use_grid_fill=False); bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free(); q = np.array([v.co[:] for v in me.vertices]); q = q[:, :2] - (q[:, :2].min(0) + q[:, :2].max(0)) / 2; ext = q.max(0) - q.min(0); q = q / ext * np.array([0.46, 0.088])
    yt = solid[1]; V = []; zt = seam_z - 0.155
    for a, b in q:
        p = np.array([line_x(zt + b) - s * a, s * 3.0, zt + b]); d = np.array([0, -s, 0]); lp, nn, _, _ = yt.ray_cast(Vector(loc([p])[0]), Vector(d @ R.T))
        V.append(world([np.array(lp)])[0] - d * 0.006 if lp is not None else p)
    add(f"SliderLogo{side}", V, [tuple(p.vertices) for p in me.polygons], M["copper"]); ob[f"SliderLogo{side}"].name = f"Yoke_Logo_{side}"
FONT = next(f for f in (r"C:\Windows\Fonts\ROCKB.TTF", r"C:\Windows\Fonts\ROCKEB.TTF", r"C:\Windows\Fonts\georgiab.ttf") if os.path.exists(f))
for side, s in (("L", -1), ("R", 1)): cup(side, s)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", export_apply=True, export_image_format="JPEG", export_jpeg_quality=85, export_yup=True)
print("OUT", os.path.getsize(OUT), sum(len(o.data.polygons) for o in bpy.data.objects if o.type == "MESH"))
