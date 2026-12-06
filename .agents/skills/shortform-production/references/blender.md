# Headless Blender 5.2 LTS Craft & `blender_kit`

Self-contained Blender 5.2 LTS authoring, baking, and rendering standard for `shortform-production` and `shortform-board`. Use when a board or episode needs custom `.glb` 3D models, boolean hard-surface cutaways, procedural Geometry Nodes setups, programmatic organic sculpting, Grease Pencil v3 3D/2.5D line art, or offline Cycles/EEVEE sequence renders for HyperFrames.

All Blender work in this workspace runs **100% headlessly (`-b --factory-startup --python-exit-code 1`)**—never open GUI Blender windows, never rely on interactive viewport brushes, and never depend on external model marketplaces.

---

## 1. Execution channels (Colab GPU first, local on-demand fallback)

1. **Google Colab GPU offload (default when `COLAB_REFRESH_TOKEN` is set):**
   [`colab_runner.py`](../../../scripts/colab_runner.py) bootstraps Blender 5.2.5 LTS once per warm `ce-gpu` session and **automatically syncs** both `productions/<slug>` and `.agents/skills/shortform-production/scripts/blender_kit`:
   ```bash
   python3 .agents/scripts/colab_runner.py blender <slug> --gpu T4 -- \
     -b --factory-startup --python-exit-code 1 \
     -P productions/<slug>/3d/build_assets.py
   ```
   Remember to release warm sessions (`python3 .agents/scripts/colab_runner.py down`) at the end of the pipeline under [Google Colab offload](colab-offload.md).
2. **Local headless execution (when explicitly running `--local` or `COLAB_OFFLOAD=off`):**
   Install Blender 5.2 LTS on demand if not yet on `PATH`:
   ```bash
   bash .agents/scripts/install-optional.sh blender
   blender -b --factory-startup --python-exit-code 1 -P productions/<slug>/3d/build_assets.py -- --out productions/<slug>/video/assets/models
   ```
3. **CLI flag order is strictly left-to-right:**
   Always place `[scene.blend]`, `--factory-startup`, `--python-exit-code 1`, `-P script.py`, `-E CYCLES|BLENDER_EEVEE`, `-o /abs/out/frame_####`, and `-F PNG` **before** `-f <frame>` or `-s <start> -e <end> -a` (flags placed after `-f`/`-a` are ignored for that render). Pass custom script arguments after `--`.

---

## 2. Internal `blender_kit` toolkit

Ten headless-verified helper modules live in [`.agents/skills/shortform-production/scripts/blender_kit/`](../scripts/blender_kit/__init__.py) (adapted from `scenario-labs/skills`, MIT License, with all GUI-only code stripped and sibling imports wired together).

Inside any Blender `-P` script, bootstrap the kit at the top of the file:

```python
import os, sys
# Works identically at repo root locally and inside /content/ce/blender-<slug>/ on Colab
KIT_DIR = os.path.abspath(".agents/skills/shortform-production/scripts/blender_kit")
if KIT_DIR not in sys.path:
    sys.path.insert(0, KIT_DIR)

import bx_audit, bx_review, bx_export
```

| Module | Purpose & key entrypoints |
| --- | --- |
| `bx_audit` | Objective mesh & deliverable gate: `bx_audit.audit(obj)` and `bx_audit.deliverable(parts, profile="web")` check non-manifold edges, flipped normals, zero-area faces, unapplied scale, floating parts, and triangle budgets. |
| `bx_review` | Headless visual orbit substitute: `bx_review.review(objs, out_dir, views=("front","side","three_quarter","low"), modes=("silhouette","matcap","wire"))`, `playblast(mp4_path)`, and `turntable(obj, mp4_path)`. |
| `bx_export` | Metric grounding & verified export: `bx_export.ground(parts, width=...|height=...)` (applies scale to `1,1,1`, centers base at `(0,0,0)`), `export(path, "web", objects=parts)` (GLB + meshopt + WebP), `round_trip(path, objects=parts, preset="web")`, and `glb_summary(path)` (runs in plain Python without Blender). |
| `bx_hardsurface` | Non-destructive hard-surface modeling: `make_cutter(...)`, `hard_surface_stack(...)` (Mirror -> design Bevel -> Booleans -> micro Bevel -> Smooth by Angle -> Weighted Normal), and shading QA on evaluated meshes. |
| `bx_gn` | Blender 5.2 Geometry Nodes builder: clean Python graph construction (`Simulation`, `Repeat`, `ForEach` zones) using 5.2's `tree.interface` and `mod.properties.inputs.<id>.value`. |
| `bx_sculpt` | Programmatic headless sculpting without a tablet: `Sculptor` operations (grab, clay, crease, corner/plane cuts), SDF primitive assembly (`sd_ellipsoid`, etc.), and `union_remesh(...)`. |
| `bx_materials` | Principled BSDF v2 / procedural / stylized / triplanar shader builders, UV-space procedural masks, and `audit_material(mat)` color-space/socket verification. |
| `bx_light` | Motivated 3-point/studio/HDRI rigs, AgX/Standard color management presets, EEVEE/Cycles settings, and 5.x compositor node-group helpers (`Glare` bloom, vignette). |
| `bx_anim` | Slotted-Action keyframe animation (5.0+ channelbags), stepped blocking -> spline polish, motion arcs, contact-foot slip checks, and onion-skin strips. |
| `bx_gp` | Grease Pencil v3 (`GREASEPENCIL`) headless stroke authoring, tapered pressure profiles, Delaunay fills (`fill_id`), 3D `LINEART` modifiers, and frame contact sheets. |

---

## 3. Two official delivery routes into HyperFrames

Build big-to-small in stages, keep scripts idempotent (tag generated objects `ob["ce_task"] = 1` in an owned collection so reruns clean up cleanly without `.001` duplicates), and **never mark an asset or render done without inspecting its rendered PNG**.

### Route A — Baked `.glb` assets for Three.js scenes (default for 3D boards & mechanisms)

Use when HyperFrames owns interactive/seekable camera choreography, twin-world dioramas, labels, or combined scenes:

1. **Author at real metric scale (`1 unit = 1 m`):** Blender is Z-up with front facing `-Y` (`io_scene_gltf2` automatically converts to glTF's Y-up `+Z` forward on export). Keep `scene.unit_settings.scale_length = 1.0`.
2. **Ground & freeze transforms:** Run `bx_export.ground(parts, height=...)` (or explicit `width=`) on static props so object scale becomes `(1, 1, 1)` and the bottom-center of the base sits at `(0, 0, 0)`. For hinged/rotating mechanism sub-parts (gears, levers, valves, lids), apply scale (`Matrix.Diagonal(obj.scale)`) while placing each moving part's origin at its true mechanical pivot/hinge axis.
3. **Run mesh & visual QA before export:**
   - Assert `g = bx_audit.deliverable(parts, profile="web"); assert g["pass"], g["errors"]` (or inspect `bx_audit.audit(obj)`).
   - Render `sheet = bx_review.review(parts, out_dir)` and inspect the contact sheet PNG with `read_file`—check silhouette readability at phone scale, boolean shading smears, inside-out normals (`culling=True`), and floating gaps.
4. **Export web-ready `.glb` & round-trip verify:**
   ```python
   ex = bx_export.export(glb_path, "web", objects=parts)  # GLB + meshopt + WebP in 5.2
   rt = bx_export.round_trip(glb_path, objects=parts, preset="web")
   assert not rt["diffs"], rt["diffs"]
   ```
   Place episode-specific `.glb` files in `productions/<slug>/video/assets/models/` (or `boards/<slug>/assets/models/` when building reusable board kits) and load them in HyperFrames following [Three.js craft](threejs.md#5-glb-asset-pipeline--performance-gates).

### Route B — Pre-rendered 9:16 sequences or transparent layers

Use when offline Cycles path-tracing, volumetric shaders, complex fluid/cloth bakes, or Grease Pencil v3 2D/3D hybrid shots are simpler and richer as rendered frames composited inside HyperFrames:

1. **Match the board contract:** Set `scene.render.resolution_x = 1080`, `resolution_y = 1920` (or exact panel dimensions), `resolution_percentage = 100`, `scene.render.fps = 30`. Keep primary focal action clear of the board's caption band (`>= 60 px` clearance).
2. **Color management:** Use `AgX` (`look = 'AgX - Base Contrast'` or `'AgX - Punchy'`) for physically lit 3D scenes; use `Standard` when exact hex brand colors or flat Grease Pencil fills must match HTML/SVG overlays pixel-for-pixel.
3. **Alpha transparency for composited layers:** Set `scene.render.film_transparent = True`, `image_settings.media_type = 'IMAGE'`, `file_format = 'PNG'`, `color_mode = 'RGBA'`. Render frame sequences (`-s 1 -e N -a`) and either mount deterministic frame sequences in HyperFrames or encode to WebM VP9 with alpha / H.264 MP4 via FFmpeg, verifying exact duration (`ffprobe`) and clean alpha premultiplication before final preview.

---

## 4. Blender 5.2 LTS breaking API guardrails (never write 2.8x–4.x `bpy` code)

Most training-data Blender snippets target 2.8x–4.2 and **crash or fail silently in Blender 5.2 LTS**. Enforce these verified 5.2 rules in every script:

| Legacy pattern (broken in 5.2) | Mandatory Blender 5.2 LTS API |
| --- | --- |
| `bpy.ops.x.y({"selected_objects": objs})` | `with bpy.context.temp_override(object=ob, active_object=ob, selected_objects=objs): bpy.ops.x.y()` (dict arg raises `ValueError`). Prefer the data API (`bpy.data`, `bmesh`, `foreach_set`) over `bpy.ops` whenever possible. |
| `scene.render.engine = 'BLENDER_EEVEE_NEXT'` | `'BLENDER_EEVEE'` (5.0+ restored the ID), `'CYCLES'`, or `'BLENDER_WORKBENCH'`. |
| `mesh.use_auto_smooth = True`, `mesh.calc_normals_split()` | Removed in 4.1. Use `bpy.ops.object.shade_auto_smooth(angle=math.radians(30))` (adds pinned Smooth by Angle GN modifier) or `shade_smooth_by_angle(...)`; read `mesh.corner_normals`. |
| `edge.bevel_weight`, `edge.crease`, `mesh.vertex_colors` | Attributes API: `bevel_weight_edge`, `crease_edge` (`mesh.edge_creases_ensure()`), and `mesh.color_attributes.new(name, type='FLOAT_COLOR', domain='CORNER')`. |
| Boolean `mod.solver = 'FAST'` | `'FLOAT'` or `'MANIFOLD'` (fast & exact on watertight meshes in 4.5+; `'FAST'` was renamed in 5.0). |
| `mat.use_nodes = True`; Principled `"Specular"`, `"Transmission"`, `"Clearcoat"`, `"Subsurface"`, `"Emission"` | `materials.new()` already creates nodes (`use_nodes` deprecated). Principled v2 socket names (always index by name, never integer index): `"Specular IOR Level"`, `"Transmission Weight"`, `"Coat Weight"`, `"Subsurface Weight"`, `"Emission Color"` **plus** `"Emission Strength" > 0` (defaults to `0.0`!). |
| `ShaderNodeTexMusgrave`, `ShaderNodeSeparateRGB`, `ShaderNodeMixRGB` | Removed: use `ShaderNodeTexNoise` (fractal types), `ShaderNodeSeparateColor` / `ShaderNodeCombineColor`, and `ShaderNodeMix`. |
| `scene.eevee.use_bloom`, `use_ssr`, `use_gtao`, `mat.blend_method` | Removed in EEVEE Next: use `scene.eevee.use_raytracing`, `use_fast_gi`, per-light `light.use_shadow` + `use_shadow_jitter`, `mat.surface_render_method` (`'DITHERED'|'BLENDED'`), `obj.visible_shadow`, and Compositor `Glare` (`Bloom`) node. |
| `scene.use_nodes = True; scene.node_tree` & `CompositorNodeComposite` | Removed in 5.0: create `tree = bpy.data.node_groups.new("Comp", "CompositorNodeTree"); scene.compositing_node_group = tree`, add `NodeGroupOutput` + `tree.interface.new_socket(name="Image", in_out="OUTPUT", socket_type="NodeSocketColor")`, and use `ShaderNodeMath`/`ShaderNodeMix`/`ShaderNodeValToRGB`. |
| `image_settings.file_format = 'FFMPEG'` directly | Set `scene.render.image_settings.media_type = 'VIDEO'` **first**, then configure `ffmpeg.format` / `codec` (`'IMAGE'` for PNG/WebP/EXR; `'MULTI_LAYER_IMAGE'` for multilayer EXR). |
| Image color space `'Raw'` or `'Linear'` | Use `'Non-Color'` (set **before** writing float pixels!) and `'Linear Rec.709'`. |
| `action.fcurves`, `action.groups`, `action.id_root` | Removed in 5.0 (Slotted Actions): use `from bpy_extras import anim_utils; cb = anim_utils.action_ensure_channelbag_for_slot(act, ad.action_slot); cb.fcurves.ensure(...)` or `act.fcurve_ensure_for_datablock(obj, "location", index=0)`. When assigning an existing action to another object, also assign `ad.action_slot = ad.action_suitable_slots[0]`. |
| `tree.inputs.new(...)` and `gn_mod["Socket_1"] = val` | Use `tree.interface.new_socket(...)` (4.0+) and `gn_mod.properties.inputs.Socket_1.value = val` (5.2+; dict indexing on GN modifiers raises `TypeError`, look up socket identifier by name via `tree.interface.items_tree`). |
| `'GPENCIL'`, `bpy.ops.gpencil.*`, `frame.strokes`, `grease_pencil_modifiers` | Grease Pencil v3: `'GREASEPENCIL'`, `bpy.data.grease_pencils`, `frame.drawing.add_strokes([...])` (`pt.position`, `pt.radius`, `pt.opacity`, `stroke.fill_id`), and regular `obj.modifiers` (`'LINEART'`, `'GREASE_PENCIL_THICKNESS'`). |
| `import_scene.obj` / `export_scene.obj` | `bpy.ops.wm.obj_import(...)` / `bpy.ops.wm.obj_export(...)`. |

### Headless crash & stale-data prevention checklist
- **Never invoke GUI-bound operators in `-b`:** `view3d.*`, `sculpt.brush_stroke`, `paint.image_paint`, `paint.weight_paint`, `paint.mask_flood_fill`, `sculpt.mesh_filter`, modal operators, `ed.undo`, and `bpy.app.timers` either fail `poll()` or segfault headless Blender. Use `bx_sculpt`, `bmesh`, or `mesh.attributes["position"].data.foreach_set("vector", arr_f32)` instead.
- **Update before measuring:** Always call `bpy.context.view_layer.update()` before reading `obj.matrix_world`, and evaluate modifier stacks via `dg = bpy.context.evaluated_depsgraph_get(); ev = obj.evaluated_get(dg); m = ev.to_mesh(); ...; ev.to_mesh_clear()` (`obj.data` ignores unapplied modifiers!).
- **Safe iteration & references:** Iterate over slices (`for o in bpy.data.objects[:]:`) whenever renaming, linking, or removing objects; re-fetch `obj.data` references after any `bpy.ops.object.mode_set(...)`; call `.copy()` on `mathutils.Vector`/`Matrix` properties you intend to keep.
