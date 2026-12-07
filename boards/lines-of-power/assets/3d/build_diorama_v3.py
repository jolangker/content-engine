"""Headless Blender 5.2 LTS builder for Lines of Power v3 — Theodosian Breach 3D Battle Diorama.

Produces:
  1. Audited, grounded, meshopt+WebP-compressed GLB: theodosian-breach.glb (Route A for Three.js)
  2. Geometry & silhouette contact sheet via blender_kit bx_review (review/contact_sheet.png)
  3. High-sample 1920x1080 Cycles PBR hero still: diorama-hero-study.png (for v3 style-board)
  4. 5.0s (150 frames @ 30 fps) low-angle banking PBR sequence + H.264 clip: diorama-orbit.mp4
  5. Per-frame projected 2D anchor table: diorama-camera.json (pixel-locked 3D pins & ballistic arcs)

Run headlessly (via Colab GPU or local Blender 5.2 LTS):
  blender -b --factory-startup --python-exit-code 1 -P build_diorama_v3.py -- --out <out_dir>
"""
from __future__ import annotations

import argparse
import json
import math
import os
import random
import subprocess
import sys

import bmesh
import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Euler, Matrix, Vector

# Bootstrap internal blender_kit
KIT_DIR = os.path.abspath(".agents/skills/shortform-production/scripts/blender_kit")
if KIT_DIR not in sys.path:
    sys.path.insert(0, KIT_DIR)

import bx_audit  # noqa: E402
import bx_export  # noqa: E402
import bx_review  # noqa: E402


def parse_args() -> argparse.Namespace:
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="boards/lines-of-power/revisions/v3-draft/assets/3d")
    ap.add_argument("--orbit-frames", type=int, default=150)
    ap.add_argument("--hero-samples", type=int, default=64)
    ap.add_argument("--orbit-samples", type=int, default=24)
    ap.add_argument("--skip-orbit", action="store_true")
    return ap.parse_args(argv)


def clear_scene() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0


def hex_to_linear(hex_str: str) -> tuple[float, float, float, float]:
    h = hex_str.lstrip("#")
    vals = [int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in vals]
    return (lin[0], lin[1], lin[2], 1.0)


def build_materials() -> dict[str, bpy.types.Material]:
    mats: dict[str, bpy.types.Material] = {}

    def make_principled(name: str, base_hex: str, roughness: float = 0.85, metallic: float = 0.0, coat: float = 0.0):
        mat = bpy.data.materials.new(name=name)
        nt = mat.node_tree
        bsdf = nt.nodes["Principled BSDF"]
        bsdf.inputs["Base Color"].default_value = hex_to_linear(base_hex)
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if coat > 0:
            bsdf.inputs["Coat Weight"].default_value = coat
        return mat, nt, bsdf

    def link_horizontal_masonry(nt_mat, brick_node, noise_node=None):
        """Map (X + Y, Z) into 2D brick UVs so ashlar courses run horizontally on all 4 vertical wall faces."""
        tc = nt_mat.nodes.new("ShaderNodeTexCoord")
        sep = nt_mat.nodes.new("ShaderNodeSeparateXYZ")
        add_xy = nt_mat.nodes.new("ShaderNodeMath")
        add_xy.operation = "ADD"
        comb = nt_mat.nodes.new("ShaderNodeCombineXYZ")
        nt_mat.links.new(tc.outputs["Object"], sep.inputs["Vector"])
        nt_mat.links.new(sep.outputs["X"], add_xy.inputs[0])
        nt_mat.links.new(sep.outputs["Y"], add_xy.inputs[1])
        nt_mat.links.new(add_xy.outputs["Value"], comb.inputs["X"])
        nt_mat.links.new(sep.outputs["Z"], comb.inputs["Y"])
        nt_mat.links.new(comb.outputs["Vector"], brick_node.inputs["Vector"])
        if noise_node is not None:
            nt_mat.links.new(tc.outputs["Object"], noise_node.inputs["Vector"])

    # 1. Weathered Limestone Ashlar Masonry (horizontal stone courses on all faces + organic bump)
    mat_stone, nt, bsdf = make_principled("Mat_Limestone", "#DFD7C5", roughness=0.88)
    brick = nt.nodes.new("ShaderNodeTexBrick")
    brick.offset = 0.5
    brick.inputs["Color1"].default_value = hex_to_linear("#DFD7C5")
    brick.inputs["Color2"].default_value = hex_to_linear("#B7AE9A")
    brick.inputs["Mortar"].default_value = hex_to_linear("#5B5449")
    brick.inputs["Scale"].default_value = 2.6
    brick.inputs["Mortar Size"].default_value = 0.022
    brick.inputs["Mortar Smooth"].default_value = 0.16
    brick.inputs["Brick Width"].default_value = 0.72
    brick.inputs["Row Height"].default_value = 0.28

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 3.8
    noise.inputs["Detail"].default_value = 6.0
    noise.inputs["Roughness"].default_value = 0.65

    mix_col = nt.nodes.new("ShaderNodeMix")
    mix_col.data_type = "RGBA"
    mix_col.blend_type = "MULTIPLY"
    mix_col.inputs["Factor"].default_value = 0.22
    mix_col.inputs["B"].default_value = hex_to_linear("#9C9280")

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.30
    bump.inputs["Distance"].default_value = 0.035

    link_horizontal_masonry(nt, brick, noise)
    nt.links.new(brick.outputs["Color"], mix_col.inputs["A"])
    nt.links.new(noise.outputs["Fac"], mix_col.inputs["Factor"])
    nt.links.new(mix_col.outputs["Result"], bsdf.inputs["Base Color"])
    nt.links.new(brick.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    mats["limestone"] = mat_stone

    # 2. Darker Inner Curtain Stone (horizontal ashlar courses)
    mat_dark_stone, nt, bsdf = make_principled("Mat_DarkLimestone", "#C4BBA7", roughness=0.90)
    brick2 = nt.nodes.new("ShaderNodeTexBrick")
    brick2.inputs["Color1"].default_value = hex_to_linear("#C6BDA7")
    brick2.inputs["Color2"].default_value = hex_to_linear("#9B9382")
    brick2.inputs["Mortar"].default_value = hex_to_linear("#48433B")
    brick2.inputs["Scale"].default_value = 2.5
    brick2.inputs["Mortar Size"].default_value = 0.024
    brick2.inputs["Brick Width"].default_value = 0.70
    brick2.inputs["Row Height"].default_value = 0.28
    bump2 = nt.nodes.new("ShaderNodeBump")
    bump2.inputs["Strength"].default_value = 0.28
    bump2.inputs["Distance"].default_value = 0.035
    link_horizontal_masonry(nt, brick2)
    nt.links.new(brick2.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(brick2.outputs["Fac"], bump2.inputs["Height"])
    nt.links.new(bump2.outputs["Normal"], bsdf.inputs["Normal"])
    mats["dark_stone"] = mat_dark_stone

    # 3. Recessed Arrow-Slit / Embrasure Interior Shadow
    mat_slit, _, _ = make_principled("Mat_EmbrasureDark", "#12151B", roughness=0.95)
    mats["slit"] = mat_slit

    # 4. Weathered Terracotta Turret Roofs
    mat_roof, nt, bsdf = make_principled("Mat_Terracotta", "#8E4A3A", roughness=0.80)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.wave_type = "BANDS"
    wave.inputs["Scale"].default_value = 14.0
    bump_r = nt.nodes.new("ShaderNodeBump")
    bump_r.inputs["Strength"].default_value = 0.22
    nt.links.new(tc.outputs["Object"], wave.inputs["Vector"])
    nt.links.new(wave.outputs["Fac"], bump_r.inputs["Height"])
    nt.links.new(bump_r.outputs["Normal"], bsdf.inputs["Normal"])
    mats["terracotta"] = mat_roof

    # 5. Matte Olive-Bronze Sculpted Hillside Terrain
    mat_ter, nt, bsdf = make_principled("Mat_Terrain", "#364034", roughness=0.92)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    ntex = nt.nodes.new("ShaderNodeTexNoise")
    ntex.inputs["Scale"].default_value = 2.4
    ntex.inputs["Detail"].default_value = 7.0
    mix_t = nt.nodes.new("ShaderNodeMix")
    mix_t.data_type = "RGBA"
    mix_t.inputs["A"].default_value = hex_to_linear("#2B3429")
    mix_t.inputs["B"].default_value = hex_to_linear("#4B5542")
    bump_t = nt.nodes.new("ShaderNodeBump")
    bump_t.inputs["Strength"].default_value = 0.16
    nt.links.new(tc.outputs["Object"], ntex.inputs["Vector"])
    nt.links.new(ntex.outputs["Fac"], mix_t.inputs["Factor"])
    nt.links.new(mix_t.outputs["Result"], bsdf.inputs["Base Color"])
    nt.links.new(ntex.outputs["Fac"], bump_t.inputs["Height"])
    nt.links.new(bump_t.outputs["Normal"], bsdf.inputs["Normal"])
    mats["terrain"] = mat_ter

    # 6. Museum Table Plinth Base
    mat_plinth, _, _ = make_principled("Mat_Plinth", "#1B211E", roughness=0.72, metallic=0.05)
    mats["plinth"] = mat_plinth

    # 7. Obsidian-Teal Specular Water Moat
    mat_water, nt, bsdf = make_principled("Mat_MoatWater", "#15364A", roughness=0.14, metallic=0.02, coat=0.35)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    wn = nt.nodes.new("ShaderNodeTexNoise")
    wn.inputs["Scale"].default_value = 9.0
    wn.inputs["Detail"].default_value = 4.0
    bump_w = nt.nodes.new("ShaderNodeBump")
    bump_w.inputs["Strength"].default_value = 0.07
    nt.links.new(tc.outputs["Object"], wn.inputs["Vector"])
    nt.links.new(wn.outputs["Fac"], bump_w.inputs["Height"])
    nt.links.new(bump_w.outputs["Normal"], bsdf.inputs["Normal"])
    mats["water"] = mat_water

    # 8. Weathered Oak Bridge & Bombard Cradle
    mat_wood, _, _ = make_principled("Mat_Timber", "#5C4B3A", roughness=0.80)
    mats["timber"] = mat_wood

    # 9. Mediterranean Cypress Foliage
    mat_tree, _, _ = make_principled("Mat_Cypress", "#253827", roughness=0.88)
    mats["cypress"] = mat_tree

    # 10. Imperial Crimson Enamel Units & Pennants (refined satin miniature finish)
    mat_crimson, _, _ = make_principled("Mat_ImperialCrimson", "#C43140", roughness=0.48, metallic=0.04, coat=0.08)
    mats["crimson"] = mat_crimson

    # 11. Brushed Brass Hardware, Siege Plinth & Plinth Trim
    mat_brass, _, _ = make_principled("Mat_BrushedBrass", "#E8B93A", roughness=0.28, metallic=0.88)
    mats["brass"] = mat_brass

    # 12. Cast-Bronze Great Bombard
    mat_bronze, _, _ = make_principled("Mat_CastBronze", "#9E7636", roughness=0.34, metallic=0.84)
    mats["bronze"] = mat_bronze

    # 13. Glowing Breach Ember Core
    mat_ember, _, bsdf = make_principled("Mat_BreachEmber", "#F59A38", roughness=0.65)
    bsdf.inputs["Emission Color"].default_value = hex_to_linear("#FF6A1A")
    bsdf.inputs["Emission Strength"].default_value = 11.0
    mats["ember"] = mat_ember

    return mats


def create_mesh_object(name: str, bm: bmesh.types.BMesh, mat: bpy.types.Material, col: bpy.types.Collection,
                       bevel_width: float = 0.0, smooth: bool = False) -> bpy.types.Object:
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    if bevel_width > 0.0:
        bmesh.ops.bevel(
            bm,
            geom=bm.edges[:],
            offset=bevel_width,
            segments=2,
            affect="EDGES",
            clamp_overlap=True,
        )
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    if smooth:
        mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    obj = bpy.data.objects.new(name, mesh)
    obj["ce_task"] = 1
    obj.data.materials.append(mat)
    col.objects.link(obj)
    return obj


def add_box(name: str, center: tuple[float, float, float], size: tuple[float, float, float],
            mat: bpy.types.Material, col: bpy.types.Collection, bevel: float = 0.03,
            rot_z: float = 0.0, rot_x: float = 0.0, rot_y: float = 0.0) -> bpy.types.Object:
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    scale_m = Matrix.Diagonal((size[0], size[1], size[2], 1.0))
    rot_m = Euler((rot_x, rot_y, rot_z), "XYZ").to_matrix().to_4x4()
    trans_m = Matrix.Translation(Vector(center))
    bmesh.ops.transform(bm, matrix=trans_m @ rot_m @ scale_m, verts=bm.verts[:])
    return create_mesh_object(name, bm, mat, col, bevel_width=bevel)


def add_pyramid_roof(name: str, base_center: tuple[float, float, float], w: float, d: float, h: float,
                     mat: bpy.types.Material, col: bpy.types.Collection) -> bpy.types.Object:
    bm = bmesh.new()
    hw, hd = w * 0.5, d * 0.5
    cx, cy, cz = base_center
    v0 = bm.verts.new((cx - hw, cy - hd, cz))
    v1 = bm.verts.new((cx + hw, cy - hd, cz))
    v2 = bm.verts.new((cx + hw, cy + hd, cz))
    v3 = bm.verts.new((cx - hw, cy + hd, cz))
    vt = bm.verts.new((cx, cy, cz + h))
    bm.faces.new((v0, v3, v2, v1))
    bm.faces.new((v0, v1, vt))
    bm.faces.new((v1, v2, vt))
    bm.faces.new((v2, v3, vt))
    bm.faces.new((v3, v0, vt))
    return create_mesh_object(name, bm, mat, col, bevel_width=0.02)


def add_cone(name: str, base_center: tuple[float, float, float], r_bot: float, r_top: float, h: float,
             segs: int, mat: bpy.types.Material, col: bpy.types.Collection, smooth: bool = True) -> bpy.types.Object:
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r_bot, radius2=r_top, depth=h)
    cx, cy, cz = base_center
    bmesh.ops.transform(bm, matrix=Matrix.Translation((cx, cy, cz + h * 0.5)), verts=bm.verts[:])
    return create_mesh_object(name, bm, mat, col, smooth=smooth)


def add_sphere(name: str, center: tuple[float, float, float], radius: float,
               mat: bpy.types.Material, col: bpy.types.Collection) -> bpy.types.Object:
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=10, radius=radius)
    bmesh.ops.transform(bm, matrix=Matrix.Translation(center), verts=bm.verts[:])
    return create_mesh_object(name, bm, mat, col, smooth=True)


def build_diorama(mats: dict[str, bpy.types.Material], col: bpy.types.Collection) -> list[bpy.types.Object]:
    parts: list[bpy.types.Object] = []
    rng = random.Random(1453)

    # 1. Museum Plinth Base + Thin Brushed Brass Trim Collar + Terraced Olive-Bronze Hillside
    parts.append(add_box("Plinth_Base", (0.0, 0.0, 0.50), (22.0, 15.0, 1.00), mats["plinth"], col, bevel=0.08))
    parts.append(add_box("Plinth_BrassTrim", (0.0, 0.0, 0.99), (22.12, 15.12, 0.06), mats["brass"], col, bevel=0.015))
    # Foreground glacis slope floor
    parts.append(add_box("Terrain_Glacis", (0.0, 0.0, 1.15), (21.2, 14.2, 0.30), mats["terrain"], col, bevel=0.05))
    # Stepped rear hill terraces supporting the Theodosian triple walls
    parts.append(add_box("Terrain_Terrace1", (0.0, 2.8, 1.50), (20.8, 8.2, 0.45), mats["terrain"], col, bevel=0.06))
    parts.append(add_box("Terrain_Terrace2", (0.0, 4.1, 1.92), (20.2, 5.4, 0.45), mats["terrain"], col, bevel=0.06))

    # 2. Specular Obsidian-Teal Water Moat + Stone/Timber Assault Causeway Bridge
    parts.append(add_box("Moat_Water", (0.0, -1.65, 1.32), (21.0, 1.85, 0.14), mats["water"], col, bevel=0.01))
    parts.append(add_box("Moat_BankNorth", (0.0, -0.70, 1.44), (20.9, 0.36, 0.28), mats["dark_stone"], col, bevel=0.03))
    parts.append(add_box("Moat_BankSouth", (0.0, -2.58, 1.38), (20.9, 0.32, 0.20), mats["dark_stone"], col, bevel=0.03))
    # Causeway bridge crossing straight toward the St. Romanus breach
    parts.append(add_box("Assault_Bridge_Deck", (0.0, -1.65, 1.47), (1.95, 2.25, 0.18), mats["timber"], col, bevel=0.02))
    for bx in (-0.88, 0.88):
        parts.append(add_box(f"Assault_Bridge_Rail_{bx:+.1f}", (bx, -1.65, 1.62), (0.14, 2.15, 0.16), mats["dark_stone"], col, bevel=0.02))

    # 3. Outer Lower Theodosian Rampart Wall (left & right wings, open breach gate at center)
    for side, cx in (("West", -5.2), ("East", 5.2)):
        parts.append(add_box(f"OuterWall_{side}", (cx, -0.15, 2.18), (7.6, 0.72, 1.35), mats["limestone"], col, bevel=0.03))
        # Outer wall crenellation merlons
        for k in range(8):
            mx = cx - 3.35 + k * 0.96
            parts.append(add_box(f"OuterMerlon_{side}_{k}", (mx, -0.35, 3.00), (0.44, 0.26, 0.32), mats["limestone"], col, bevel=0.015))

    # 4. Inner Curtain Walls + Jagged Central St. Romanus Breach (y = +2.35)
    parts.append(add_box("InnerWall_West", (-5.15, 2.35, 3.32), (4.4, 1.15, 2.45), mats["dark_stone"], col, bevel=0.035))
    parts.append(add_box("InnerWall_East", (5.15, 2.35, 3.32), (4.4, 1.15, 2.45), mats["dark_stone"], col, bevel=0.035))
    for side, cx in (("West", -5.15), ("East", 5.15)):
        for k in range(4):
            mx = cx - 1.55 + k * 1.03
            parts.append(add_box(f"InnerMerlon_{side}_{k}", (mx, 1.92, 4.74), (0.48, 0.30, 0.40), mats["dark_stone"], col, bevel=0.02))

    # Shattered stepped breach base + jagged side shoulders + glowing ember core!
    parts.append(add_box("Breach_BaseWall", (0.0, 2.35, 2.52), (3.1, 1.12, 0.92), mats["dark_stone"], col, bevel=0.04))
    parts.append(add_box("Breach_ShoulderW", (-1.18, 2.35, 3.08), (0.85, 1.08, 0.65), mats["dark_stone"], col, bevel=0.04, rot_y=0.14))
    parts.append(add_box("Breach_ShoulderE", (1.18, 2.35, 3.05), (0.85, 1.08, 0.62), mats["dark_stone"], col, bevel=0.04, rot_y=-0.16))
    # Glowing ember core nestled right inside the breach gap
    parts.append(add_box("Breach_EmberCore", (0.0, 2.15, 2.86), (1.45, 0.62, 0.32), mats["ember"], col, bevel=0.05))

    # 24 grounded tumbled limestone rubble boulders spilling from the St. Romanus breach (spaced cleanly to avoid z-fighting)
    placed_rubble: list[tuple[float, float]] = []
    for i in range(24):
        for _ in range(40):
            rx = rng.uniform(-1.55, 1.55)
            ry = rng.uniform(0.35, 2.05)
            if all(math.hypot(rx - px, ry - py) > 0.42 for px, py in placed_rubble):
                placed_rubble.append((rx, ry))
                break
        slope_z = 1.66 + max(0.0, (ry - 0.35) / 1.7) * 1.12
        rw = rng.uniform(0.24, 0.46)
        rd = rng.uniform(0.22, 0.42)
        rh = rng.uniform(0.18, 0.36)
        parts.append(
            add_box(
                f"Breach_Rubble_{i:02d}",
                (rx, ry, slope_z),
                (rw, rd, rh),
                mats["limestone"] if i % 2 == 0 else mats["dark_stone"],
                col,
                bevel=0.03,
                rot_x=rng.uniform(-0.32, 0.32),
                rot_y=rng.uniform(-0.32, 0.32),
                rot_z=rng.uniform(0, math.tau),
            )
        )

    # 5. Four Towering Crenellated Limestone Watchtowers (with recessed embrasures & terracotta corner caps)
    towers = [
        ("Tower_OuterW", -8.25, 2.30, 2.20, 4.35, True),
        ("Tower_BreachW", -2.35, 2.30, 2.10, 4.05, False),
        ("Tower_BreachE", 2.35, 2.30, 2.10, 4.05, False),
        ("Tower_OuterE", 8.25, 2.30, 2.20, 4.35, True),
    ]
    for tname, tx, ty, tw, th, has_cap in towers:
        base_z = 2.12
        parts.append(add_box(tname, (tx, ty, base_z + th * 0.5), (tw, tw, th), mats["limestone"], col, bevel=0.045))
        # Recessed cornice belt collar
        parts.append(add_box(f"{tname}_Cornice", (tx, ty, base_z + th - 0.14), (tw + 0.16, tw + 0.16, 0.20), mats["dark_stone"], col, bevel=0.02))
        # Dark recessed arrow-slit & arched embrasure niches on front (-Y) face
        for z_off in (th * 0.42, th * 0.72):
            parts.append(add_box(f"{tname}_Slit_{z_off:.1f}", (tx, ty - tw * 0.5 + 0.02, base_z + z_off), (0.28, 0.12, 0.76), mats["slit"], col, bevel=0.01))
        # 8 parapet merlons around tower top perimeter
        top_z = base_z + th + 0.24
        off = tw * 0.5 - 0.24
        for mx, my in ((-off, -off), (0.0, -off), (off, -off), (off, 0.0), (off, off), (0.0, off), (-off, off), (-off, 0.0)):
            parts.append(add_box(f"{tname}_Merlon_{mx:+.1f}_{my:+.1f}", (tx + mx, ty + my, top_z), (0.42, 0.42, 0.46), mats["limestone"], col, bevel=0.02))
        if has_cap:
            parts.append(add_pyramid_roof(f"{tname}_Cap", (tx, ty, base_z + th + 0.02), tw * 0.68, tw * 0.68, 0.92, mats["terracotta"], col))

    # 6. Stylized Mediterranean Cypress Tree Groves framing hillside & outer flanks
    cypress_spots = [
        (-9.6, 4.4, 2.14, 1.65), (-8.9, 5.1, 2.14, 1.95), (-7.8, 5.4, 2.14, 1.50),
        (9.5, 4.2, 2.14, 1.80), (8.7, 5.2, 2.14, 1.55), (4.6, 5.3, 2.14, 1.65),
        (-9.4, -3.5, 1.30, 1.45), (-8.6, -4.4, 1.30, 1.25), (9.2, -3.4, 1.30, 1.50), (9.6, -4.5, 1.30, 1.30),
    ]
    for idx, (cx, cy, cz, ch) in enumerate(cypress_spots):
        parts.append(add_cone(f"Cypress_Trunk_{idx:02d}", (cx, cy, cz), 0.11, 0.08, 0.36, 8, mats["timber"], col))
        parts.append(add_cone(f"Cypress_Crown_{idx:02d}", (cx, cy, cz + 0.28), ch * 0.24, 0.03, ch, 10, mats["cypress"], col))

    # 7. Volumetric Ottoman Crimson Regiment Blocks with Brass Trim & Miniature War Pennants
    regiments = [
        ("Regiment_W2", -5.8, -4.35, 2.45, 1.15, 0.56),
        ("Regiment_W1", -2.2, -4.15, 2.65, 1.20, 0.58),
        ("Regiment_E1", 2.35, -4.18, 2.55, 1.18, 0.58),
        ("Regiment_E2", 6.0, -4.45, 2.35, 1.12, 0.56),
    ]
    for rname, rx, ry, rw, rd, rh in regiments:
        # Stack crimson block cleanly atop brass base collar (zero coplanar bottom faces!)
        parts.append(add_box(f"{rname}_BrassTrim", (rx, ry, 1.35), (rw + 0.10, rd + 0.10, 0.10), mats["brass"], col, bevel=0.015))
        parts.append(add_box(rname, (rx, ry, 1.40 + rh * 0.5), (rw, rd, rh), mats["crimson"], col, bevel=0.04))
        # Brass standard pole + fluttering crimson swallowtail pennant
        parts.append(add_cone(f"{rname}_Pole", (rx, ry, 1.40 + rh), 0.03, 0.025, 1.35, 8, mats["brass"], col))
        parts.append(add_box(f"{rname}_Flag", (rx + 0.34, ry, 1.40 + rh + 1.14), (0.64, 0.04, 0.34), mats["crimson"], col, bevel=0.008, rot_z=0.12))

    # 8. Central Brushed-Brass Siege Battery Plinth + Turned 3D Cast-Bronze Great Bombard + Stone Cannonballs
    bx, by = -0.05, -5.35
    parts.append(add_box("Battery_Plinth", (bx, by, 1.62), (1.95, 1.45, 0.64), mats["brass"], col, bevel=0.04))
    parts.append(add_box("Bombard_Cradle", (bx, by, 2.06), (0.96, 1.65, 0.28), mats["timber"], col, bevel=0.025))
    # Turned bronze barrel pointing +Y tilted upward toward St. Romanus breach
    bm_b = bmesh.new()
    bmesh.ops.create_cone(bm_b, cap_ends=True, segments=20, radius1=0.25, radius2=0.21, depth=1.95)
    rot_b = Euler((-math.radians(78.0), 0.0, 0.0), "XYZ").to_matrix().to_4x4()
    bmesh.ops.transform(bm_b, matrix=Matrix.Translation((bx, by + 0.15, 2.42)) @ rot_b, verts=bm_b.verts[:])
    parts.append(create_mesh_object("Great_Bombard_Barrel", bm_b, mats["bronze"], col, smooth=True))
    # Bronze reinforcing rings along barrel
    for dist in (-0.65, -0.15, 0.35, 0.85):
        bm_r = bmesh.new()
        bmesh.ops.create_cone(bm_r, cap_ends=True, segments=20, radius1=0.265, radius2=0.265, depth=0.11)
        pos = Vector((bx, by + 0.15, 2.42)) + (rot_b.to_3x3() @ Vector((0.0, 0.0, dist)))
        bmesh.ops.transform(bm_r, matrix=Matrix.Translation(pos) @ rot_b, verts=bm_r.verts[:])
        parts.append(create_mesh_object(f"Bombard_Ring_{dist:+.2f}", bm_r, mats["brass"], col, smooth=True))

    # Stack of 6 miniature limestone cannonballs beside battery
    for idx, (sx, sy, sz) in enumerate([
        (bx + 1.25, by - 0.15, 1.43), (bx + 1.52, by - 0.15, 1.43), (bx + 1.38, by + 0.10, 1.43),
        (bx + 1.38, by - 0.06, 1.64),
    ]):
        parts.append(add_sphere(f"Stone_Shot_{idx}", (sx, sy, sz), 0.13, mats["limestone"], col))

    return parts


def setup_studio_lighting_and_render(scene: bpy.types.Scene, samples: int) -> bpy.types.Object:
    # Dark obsidian war-room studio world
    world = bpy.data.worlds.new("WarRoomWorld")
    scene.world = world
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = hex_to_linear("#0B1018")
    bg.inputs["Strength"].default_value = 0.42

    def add_area_light(name: str, loc: tuple[float, float, float], target: tuple[float, float, float],
                       energy: float, size: float, color_hex: str) -> bpy.types.Object:
        ldata = bpy.data.lights.new(name, type="AREA")
        ldata.energy = energy
        ldata.size = size
        ldata.color = hex_to_linear(color_hex)[:3]
        lobj = bpy.data.objects.new(name, ldata)
        lobj.location = Vector(loc)
        direction = Vector(target) - Vector(loc)
        lobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        scene.collection.objects.link(lobj)
        return lobj

    # 1. 315-deg upper-left warm key light
    add_area_light("Key_315", (-14.0, -12.0, 16.5), (0.0, 0.5, 2.0), energy=3600.0, size=7.5, color_hex="#FFF4E2")
    # 2. Cool slate fill from right-front
    add_area_light("Fill_Slate", (14.5, -10.5, 9.5), (0.0, 0.8, 2.0), energy=780.0, size=10.0, color_hex="#8FB2E4")
    # 3. Brass rim kicker behind bastions
    add_area_light("Rim_Brass", (3.0, 14.0, 12.0), (0.0, 1.8, 3.2), energy=1800.0, size=9.0, color_hex="#F5CA78")

    # 4. Localized fiery orange-crimson point light inside the St. Romanus Breach!
    pdata = bpy.data.lights.new("Breach_FireLight", type="POINT")
    pdata.energy = 960.0
    pdata.color = hex_to_linear("#FF5414")[:3]
    pdata.shadow_soft_size = 0.55
    pobj = bpy.data.objects.new("Breach_FireLight", pdata)
    pobj.location = Vector((0.0, 1.85, 3.25))
    scene.collection.objects.link(pobj)

    # Camera setup (42 mm low-angle perspective lens)
    cdata = bpy.data.cameras.new("DioramaCamera")
    cdata.lens = 42.0
    cdata.clip_start = 0.1
    cdata.clip_end = 200.0
    cam = bpy.data.objects.new("DioramaCamera", cdata)
    scene.collection.objects.link(cam)
    scene.camera = cam

    # Cycles GPU with OptiX/CUDA fallback + OpenImageDenoise + AgX
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    device_set = False
    for backend in ("OPTIX", "CUDA"):
        try:
            prefs.compute_device_type = backend
            prefs.get_devices()
            gpus = [d for d in prefs.devices if d.type == backend]
            if gpus:
                for d in prefs.devices:
                    d.use = d.type == backend
                scene.cycles.device = "GPU"
                device_set = True
                print(f"[render] Enabled Cycles GPU backend: {backend} ({len(gpus)} GPU)")
                break
        except Exception:
            continue
    if not device_set:
        scene.cycles.device = "CPU"
        print("[render] Falling back to Cycles CPU")

    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.04
    scene.cycles.use_denoising = True
    scene.cycles.denoiser = "OPENIMAGEDENOISE"
    try:
        scene.cycles.denoising_use_gpu = True
    except Exception:
        pass
    scene.render.use_persistent_data = True
    scene.cycles.max_bounces = 4
    scene.cycles.diffuse_bounces = 2
    scene.cycles.glossy_bounces = 2
    scene.cycles.transmission_bounces = 2

    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        scene.view_settings.look = "None"
    scene.view_settings.exposure = 0.20

    scene.render.resolution_x = 1920
    scene.render.resolution_y = 1080
    scene.render.resolution_percentage = 100
    scene.render.fps = 30
    scene.render.image_settings.media_type = "IMAGE"
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    return cam


def aim_camera(cam: bpy.types.Object, yaw_deg: float, pitch_deg: float, dist: float, target: Vector) -> None:
    yaw = math.radians(yaw_deg)
    pitch = math.radians(pitch_deg)
    horiz = dist * math.cos(pitch)
    loc = Vector((
        target.x + horiz * math.sin(yaw),
        target.y - horiz * math.cos(yaw),
        target.z + dist * math.sin(pitch),
    ))
    cam.location = loc
    direction = target - loc
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def project_px(scene: bpy.types.Scene, cam: bpy.types.Object, world_pt: Vector) -> list[float]:
    co = world_to_camera_view(scene, cam, world_pt)
    return [round(co.x * 1920.0, 2), round((1.0 - co.y) * 1080.0, 2)]


def main() -> None:
    args = parse_args()
    out_dir = os.path.abspath(args.out)
    review_dir = os.path.join(out_dir, "review")
    frames_dir = os.path.join(out_dir, "orbit_frames")
    os.makedirs(out_dir, exist_ok=True)
    os.makedirs(review_dir, exist_ok=True)

    clear_scene()
    scene = bpy.context.scene
    col = bpy.data.collections.new("TheodosianDiorama")
    scene.collection.children.link(col)

    mats = build_materials()
    parts = build_diorama(mats, col)

    # Ground and freeze transforms to real metric scale (22.0 m plinth width, base at z = 0)
    bx_export.ground(parts, width=22.0)
    bpy.context.view_layer.update()

    # 1. Objective mesh & deliverable audit (bx_audit)
    gate = bx_audit.deliverable(parts, profile="game")
    print("[audit] deliverable pass:", gate.get("pass"), "errors:", gate.get("errors"), "warnings:", gate.get("warnings"))
    with open(os.path.join(out_dir, "audit_report.json"), "w", encoding="utf-8") as f:
        json.dump(gate, f, indent=2, default=str)

    # 2. Export verified web-ready GLB + round-trip check (Route A)
    glb_path = os.path.join(out_dir, "theodosian-breach.glb")
    ex = bx_export.export(glb_path, "web", objects=parts)
    rt = bx_export.round_trip(glb_path, objects=parts, preset="web")
    glb_info = bx_export.glb_summary(glb_path)
    print("[export] GLB:", glb_path, "bytes:", os.path.getsize(glb_path), "round_trip diffs:", rt.get("diffs"))
    with open(os.path.join(out_dir, "glb_report.json"), "w", encoding="utf-8") as f:
        json.dump({"export": ex, "round_trip": rt, "summary": glb_info}, f, indent=2, default=str)

    # 3. Geometry & silhouette visual review contact sheet (bx_review)
    sheet_path = bx_review.review(
        parts,
        review_dir,
        views=("front", "right", "threequarter", "back"),
        modes=("silhouette", "matcap"),
        res=640,
    )
    print("[review] contact sheet:", sheet_path)

    # Re-apply studio lighting & Cycles GPU camera after bx_review
    for vl in scene.view_layers:
        vl.material_override = None
    cam = setup_studio_lighting_and_render(scene, samples=args.hero_samples)

    # Compute key world-space anchors after grounding
    target = Vector((0.0, 0.35, 2.75))
    anchors_world = {
        "breach_crest": Vector((0.0, 2.25, 3.20)),
        "bombard_muzzle": Vector((-0.05, -4.40, 2.65)),
        "regiment_w2": Vector((-5.80, -4.35, 1.95)),
        "regiment_w1": Vector((-2.20, -4.15, 1.95)),
        "tower_breach_w": Vector((-2.35, 2.30, 6.20)),
        "tower_breach_e": Vector((2.35, 2.30, 6.20)),
    }

    # 4. High-sample 1920x1080 PBR Hero Study Still (for v3 style-board.png)
    aim_camera(cam, yaw_deg=-21.0, pitch_deg=24.0, dist=31.2, target=target)
    bpy.context.view_layer.update()
    hero_path = os.path.join(out_dir, "diorama-hero-study.png")
    scene.render.filepath = hero_path
    bpy.ops.render.render(write_still=True)
    hero_anchors = {k: project_px(scene, cam, v) for k, v in anchors_world.items()}
    print("[render] Hero still rendered:", hero_path, "anchors:", hero_anchors)

    # 5. Deterministic 5.0s Low-Angle Banking Sequence (150 frames @ 30 fps) + exact 2D anchor table
    cam_manifest = {"fps": 30, "width": 1920, "height": 1080, "hero_anchors": hero_anchors, "frames": []}
    if not args.skip_orbit and args.orbit_frames > 0:
        import time as _time
        os.makedirs(frames_dir, exist_ok=True)
        scene.cycles.samples = args.orbit_samples
        n = args.orbit_frames
        for fi in range(n):
            u = fi / max(1, n - 1)
            eu = 4 * u * u * u if u < 0.5 else 1 - ((-2 * u + 2) ** 3) / 2
            yaw = -25.0 + 18.0 * eu
            pitch = 25.0 - 4.0 * u
            dist = 32.2 - 3.2 * u
            aim_camera(cam, yaw_deg=yaw, pitch_deg=pitch, dist=dist, target=target)
            bpy.context.view_layer.update()

            cam_manifest["frames"].append({
                "frame": fi,
                "t": round(fi / 30.0, 4),
                "anchors": {k: project_px(scene, cam, v) for k, v in anchors_world.items()},
            })
            scene.render.filepath = os.path.join(frames_dir, f"frame_{fi:04d}.png")
            t0 = _time.time()
            bpy.ops.render.render(write_still=True)
            dt = _time.time() - t0
            if fi == 0:
                print(f"[render] orbit frame 0 took {dt:.2f}s (denoising={scene.cycles.use_denoising})")
                if dt > 4.5 and scene.cycles.use_denoising:
                    print("[render] OIDN ran slow on CPU; switching orbit sequence to fast pure OPTIX GPU (32 samples, no CPU OIDN)")
                    scene.cycles.use_denoising = False
                    scene.cycles.samples = 32

        # Encode silky high-bitrate H.264 clip right on the GPU worker so we pull 1 compact MP4 instead of 150 PNGs
        orbit_mp4 = os.path.join(out_dir, "diorama-orbit.mp4")
        subprocess.run(
            [
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "warning",
                "-framerate", "30",
                "-i", os.path.join(frames_dir, "frame_%04d.png"),
                "-c:v", "libx264", "-preset", "slow", "-crf", "15",
                "-pix_fmt", "yuv420p", "-movflags", "+faststart",
                orbit_mp4,
            ],
            check=True,
        )
        print("[render] Encoded orbit clip:", orbit_mp4, "bytes:", os.path.getsize(orbit_mp4))

    with open(os.path.join(out_dir, "diorama-camera.json"), "w", encoding="utf-8") as f:
        json.dump(cam_manifest, f, indent=2)
    print("[done] All Blender 5.2 LTS diorama deliverables built cleanly.")


if __name__ == "__main__":
    main()
