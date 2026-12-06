"""Internal headless Blender 5.2 LTS toolkit for shortform-production & shortform-board.

Modules in this directory are adapted from scenario-labs/skills (MIT License)
for headless execution (`blender -b --factory-startup --python-exit-code 1`)
locally or via `colab_runner.py blender <slug>`.

Available modules (import after adding `KIT_DIR` to `sys.path` inside Blender):
- `bx_audit`: Objective mesh & deliverable checks (non-manifold, normals, scale, bounds)
- `bx_review`: Multi-angle contact sheets (front/side/3-quarter/low; silhouette/matcap/wire), playblasts & turntables
- `bx_export`: Real-metre grounding (`ground`), GLB web/meshopt/WebP export, round-trip verification & pure-Python `glb_summary`
- `bx_hardsurface`: Hard-surface booleans, cutters, bevel stacks & shading QA
- `bx_gn`: Blender 5.2 Geometry Nodes graph builder (`mod.properties.inputs`)
- `bx_sculpt`: Programmatic headless mesh sculpting, SDF primitives & voxel union remesh
- `bx_materials`: Principled BSDF v2 / procedural / stylized materials & material QA
- `bx_light`: Studio/3-point/HDRI lighting rigs, AgX color management & 5.x compositor helpers
- `bx_anim`: Slotted-Action keyframe animation, stepped blocking, arcs & contact checks
- `bx_gp`: Grease Pencil v3 headless strokes, fills, Line Art & frame contact sheets
"""
from __future__ import annotations

import os
import sys

KIT_DIR = os.path.dirname(os.path.abspath(__file__))

MODULES = (
    "bx_audit",
    "bx_review",
    "bx_export",
    "bx_hardsurface",
    "bx_gn",
    "bx_sculpt",
    "bx_materials",
    "bx_light",
    "bx_anim",
    "bx_gp",
)


def ensure_path() -> str:
    """Ensure `blender_kit` is on `sys.path` so sibling `bx_*` modules import directly."""
    if KIT_DIR not in sys.path:
        sys.path.insert(0, KIT_DIR)
    return KIT_DIR
