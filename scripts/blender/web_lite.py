# Make a light copy of a headset GLB for the website: fewer polygons, smaller textures, Draco-compressed.
# Keeps node and material names (the app's loader relies on them).
# blender -b --factory-startup --python web_lite.py -- IN.glb OUT.glb [ratio=0.35] [texsize=512] [keep=0.8]
# ratio applies to heavy meshes (over HEAVY polygons: hidden hardware, dense grilles); everything else only
# loses a little (keep), because decimating the visible shells hard tears and streaks them.
import bpy, sys, os
argv = sys.argv[sys.argv.index("--") + 1:]
src, out = argv[0], argv[1]
ratio = float(argv[2]) if len(argv) > 2 else 0.35
tex = int(argv[3]) if len(argv) > 3 else 512
keep = float(argv[4]) if len(argv) > 4 else 0.8
HEAVY = 40000
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
for o in bpy.context.scene.objects:
    if o.type != 'MESH' or len(o.data.polygons) < 400:
        continue
    m = o.modifiers.new("lite", 'DECIMATE')
    m.ratio = ratio if len(o.data.polygons) > HEAVY else keep
    m.use_collapse_triangulate = True
    # Keep UV islands, seams and material borders intact: collapsing across them smears the textures
    # (and the normal map, which shows as streaky highlights on the cups).
    m.delimit = {'UV', 'SEAM', 'MATERIAL'}
for im in bpy.data.images:
    if im.size[0] > tex or im.size[1] > tex:
        s = tex / max(im.size)
        im.scale(max(1, int(im.size[0] * s)), max(1, int(im.size[1] * s)))
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_apply=True, export_image_format='WEBP',
                          export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=7,
                          export_yup=True)
print("Exported", out, os.path.getsize(out))
