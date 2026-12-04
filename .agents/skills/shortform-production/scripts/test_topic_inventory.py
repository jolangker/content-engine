"""Offline unit tests for topic_inventory across local, origin/main, and open PRs."""
import io
import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

from topic_inventory import collect_inventory, find_matches, main


def _proc(cmd: list[str], returncode: int = 0, stdout: str = "", stderr: str = "") -> subprocess.CompletedProcess[str]:
    return subprocess.CompletedProcess(args=cmd, returncode=returncode, stdout=stdout, stderr=stderr)


class TopicInventoryTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / "TRACKER.json").write_text(
            json.dumps(
                {
                    "boards": [{"slug": "budidaya-di-halaman", "status": "approved", "path": "boards/budidaya-di-halaman"}],
                    "productions": [
                        {
                            "slug": "kolam-lele-di-halaman",
                            "topic": "Kolam terpal lele di sudut halaman",
                            "board": "budidaya-di-halaman",
                            "stage": "drive_upload",
                            "status": "complete",
                            "path": "productions/kolam-lele-di-halaman",
                        }
                    ],
                },
                indent=2,
            )
            + "\n",
            encoding="utf-8",
        )
        untracked = self.root / "productions" / "draf-lokal-belum-tercatat"
        untracked.mkdir(parents=True)
        (untracked / "EPISODE.md").write_text(
            "# Judul Draf Lokal\n\n- **Topic:** Hidroponik wick botol bekas di teras\n",
            encoding="utf-8",
        )

    def test_collects_local_origin_main_and_open_prs_without_stale_false_positives(self):
        origin_tracker = {
            "boards": [],
            "productions": [
                {
                    "slug": "kolam-lele-di-halaman",
                    "topic": "Kolam terpal lele di sudut halaman",
                    "board": "budidaya-di-halaman",
                    "stage": "drive_upload",
                    "status": "complete",
                    "path": "productions/kolam-lele-di-halaman",
                },
                {
                    "slug": "kolam-patin-di-halaman",
                    "topic": "Kolam terpal dalam ikan patin di halaman",
                    "board": "budidaya-di-halaman",
                    "stage": "drive_upload",
                    "status": "complete",
                    "path": "productions/kolam-patin-di-halaman",
                },
            ],
        }
        pr101_tracker = {
            "boards": [],
            "productions": [
                # Intentionally older stage on stale branch; PR #101 did not touch kolam-lele-di-halaman.
                {
                    "slug": "kolam-lele-di-halaman",
                    "topic": "Kolam terpal lele di sudut halaman",
                    "board": "budidaya-di-halaman",
                    "stage": "export",
                    "status": "complete",
                    "path": "productions/kolam-lele-di-halaman",
                },
                {
                    "slug": "kandang-jangkrik-kalung-halaman",
                    "topic": "Ternak jangkrik kalung box tripleks di halaman",
                    "board": "budidaya-di-halaman",
                    "stage": "drive_upload",
                    "status": "complete",
                    "path": "productions/kandang-jangkrik-kalung-halaman",
                },
            ],
        }
        prs = [
            {
                "number": 101,
                "title": "feat(budidaya-di-halaman): deliver kandang-jangkrik-kalung-halaman",
                "headRefName": "feat/kandang-jangkrik-kalung-halaman",
                "headRefOid": "aaa111",
                "url": "https://github.com/example/repo/pull/101",
                "files": [
                    {"path": "TRACKER.json"},
                    {"path": "productions/kandang-jangkrik-kalung-halaman/EPISODE.md"},
                ],
            },
            {
                "number": 102,
                "title": "wip: stup lebah klanceng di halaman",
                "headRefName": "feat/stup-lebah-klanceng",
                "headRefOid": "bbb222",
                "url": "https://github.com/example/repo/pull/102",
                "files": [
                    {"path": "productions/stup-lebah-klanceng/EPISODE.md"},
                ],
            },
        ]

        def fake_runner(cmd: list[str], cwd: Path) -> subprocess.CompletedProcess[str]:
            self.assertEqual(cwd, self.root)
            if cmd[:3] == ["git", "fetch", "--quiet"]:
                return _proc(cmd, 0)
            if cmd == ["git", "show", "origin/main:TRACKER.json"]:
                return _proc(cmd, 0, stdout=json.dumps(origin_tracker))
            if cmd == ["git", "ls-tree", "-d", "--name-only", "origin/main:productions"]:
                return _proc(cmd, 0, stdout="kolam-lele-di-halaman\nkolam-patin-di-halaman\n")
            if cmd[:3] == ["gh", "pr", "list"]:
                return _proc(cmd, 0, stdout=json.dumps(prs))
            if cmd[:2] == ["git", "cat-file"]:
                return _proc(cmd, 0)
            if cmd == ["git", "show", "aaa111:TRACKER.json"]:
                return _proc(cmd, 0, stdout=json.dumps(pr101_tracker))
            if cmd == ["git", "show", "bbb222:productions/stup-lebah-klanceng/EPISODE.md"]:
                return _proc(cmd, 0, stdout="# Budidaya Lebah Klanceng\n\n- Topic: Stup lebah tanpa sengat di teras\n")
            return _proc(cmd, 1, stderr="unexpected command")

        result = collect_inventory(self.root, board="budidaya-di-halaman", runner=fake_runner)
        self.assertEqual(result.warnings, [])
        slugs_by_source = {(entry.source, entry.slug): entry for entry in result.entries}

        self.assertIn(("local_tracker", "kolam-lele-di-halaman"), slugs_by_source)
        self.assertIn(("local_untracked", "draf-lokal-belum-tercatat"), slugs_by_source)
        self.assertIn(("origin_main", "kolam-patin-di-halaman"), slugs_by_source)
        self.assertIn(("open_pr", "kandang-jangkrik-kalung-halaman"), slugs_by_source)
        self.assertIn(("open_pr", "stup-lebah-klanceng"), slugs_by_source)

        # Stale base row in PR #101 must NOT be surfaced as a new/changed PR entry.
        self.assertNotIn(("open_pr", "kolam-lele-di-halaman"), slugs_by_source)
        self.assertEqual(
            slugs_by_source[("open_pr", "stup-lebah-klanceng")].topic,
            "Stup lebah tanpa sengat di teras",
        )
        self.assertEqual(
            slugs_by_source[("local_untracked", "draf-lokal-belum-tercatat")].topic,
            "Hidroponik wick botol bekas di teras",
        )

        hits = find_matches(result.entries, "jangkrik")
        self.assertEqual([h.slug for h in hits], ["kandang-jangkrik-kalung-halaman"])

    def test_graceful_fallback_when_gh_unavailable(self):
        def fake_runner(cmd: list[str], cwd: Path) -> subprocess.CompletedProcess[str]:
            if cmd[:2] == ["gh", "pr"]:
                return _proc(cmd, 1, stderr="gh not authenticated")
            return _proc(cmd, 1, stderr="no remote")

        result = collect_inventory(self.root, allow_fetch=False, runner=fake_runner)
        slugs = {entry.slug for entry in result.entries}
        self.assertEqual(slugs, {"kolam-lele-di-halaman", "draf-lokal-belum-tercatat"})
        self.assertTrue(any("origin/main" in w for w in result.warnings))
        self.assertTrue(any("open PR" in w for w in result.warnings))

    def test_cli_offline_json_output(self):
        stdout = io.StringIO()
        with patch("sys.stdout", stdout):
            code = main(["--root", str(self.root), "--offline", "--check", "lele", "--json"])
        self.assertEqual(code, 0)
        payload = json.loads(stdout.getvalue())
        self.assertEqual(payload["counts_by_source"]["local_tracker"], 1)
        self.assertEqual([m["slug"] for m in payload["matches"]], ["kolam-lele-di-halaman"])


if __name__ == "__main__":
    unittest.main()
