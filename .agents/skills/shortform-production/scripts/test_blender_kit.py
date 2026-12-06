#!/usr/bin/env python3
"""Unit tests for the internal headless `blender_kit` toolkit."""
from __future__ import annotations

import ast
import json
import struct
import sys
import tempfile
import unittest
from pathlib import Path

_SCRIPTS_DIR = Path(__file__).resolve().parent
if str(_SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(_SCRIPTS_DIR))

import blender_kit  # noqa: E402


class TestBlenderKit(unittest.TestCase):
    def test_all_modules_exist_parse_and_have_no_legacy_paths(self) -> None:
        kit_dir = Path(blender_kit.KIT_DIR)
        self.assertTrue(kit_dir.is_dir())
        for mod_name in blender_kit.MODULES:
            mod_path = kit_dir / f"{mod_name}.py"
            self.assertTrue(mod_path.is_file(), f"Missing {mod_path}")
            src = mod_path.read_text(encoding="utf-8")
            ast.parse(src, filename=str(mod_path))
            self.assertNotIn("scenario-blender-", src, f"Legacy skill path left in {mod_name}")
            self.assertNotIn("bx_gui", src, f"GUI-only reference left in {mod_name}")

    def test_ensure_path_and_plain_python_glb_summary(self) -> None:
        kit_dir = blender_kit.ensure_path()
        self.assertIn(kit_dir, sys.path)
        import bx_export

        gltf_json = json.dumps(
            {
                "asset": {"version": "2.0"},
                "extensionsRequired": ["EXT_meshopt_compression"],
                "accessors": [{"count": 12}],
                "meshes": [{"name": "Crate", "primitives": [{"indices": 0}]}],
            }
        ).encode("utf-8")
        pad = (4 - (len(gltf_json) % 4)) % 4
        chunk = gltf_json + (b" " * pad)
        total_len = 12 + 8 + len(chunk)
        glb_bytes = struct.pack("<4sII", b"glTF", 2, total_len) + struct.pack("<I4s", len(chunk), b"JSON") + chunk

        with tempfile.NamedTemporaryFile(suffix=".glb", delete=False) as tf:
            tf.write(glb_bytes)
            tmp_path = Path(tf.name)
        try:
            summary = bx_export.glb_summary(str(tmp_path))
            self.assertEqual(summary["bytes"], total_len)
            self.assertEqual(summary["triangles"], 4)
            self.assertIn("EXT_meshopt_compression", summary["extensions_required"])
        finally:
            tmp_path.unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
