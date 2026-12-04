"""Collect known shortform productions across local checkout, origin/main, and open PRs."""
from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass, field
import json
from pathlib import Path
import re
import subprocess
import sys
from typing import Any, Callable


PRODUCTION_PATH_RE = re.compile(r"^productions/([^/]+)/")
TOPIC_LINE_RE = re.compile(
    r"^\s*-\s*(?:\*\*Topic(?:\s+selection)?(?::\*\*|\*\*:)|Topic(?:\s+selection)?:)\s*(.+)$",
    re.I,
)
HEADING_RE = re.compile(r"^\s*#\s+(.+?)\s*$")


@dataclass
class InventoryEntry:
    slug: str
    topic: str
    board: str | None
    stage: str | None
    status: str | None
    source: str
    path: str
    pr_number: int | None = None
    pr_title: str | None = None
    pr_url: str | None = None
    head_branch: str | None = None


@dataclass
class InventoryResult:
    root: str
    board_filter: str | None
    entries: list[InventoryEntry] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)
    counts_by_source: dict[str, int] = field(default_factory=dict)

    def to_dict(self) -> dict[str, Any]:
        return {
            "root": self.root,
            "board_filter": self.board_filter,
            "counts_by_source": self.counts_by_source,
            "warnings": self.warnings,
            "entries": [asdict(entry) for entry in self.entries],
        }


CommandRunner = Callable[[list[str], Path], subprocess.CompletedProcess[str]]


def _default_runner(cmd: list[str], cwd: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        cmd,
        cwd=str(cwd),
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=False,
    )


def find_project_root(start: Path) -> Path:
    resolved = start.resolve()
    for candidate in (resolved, *resolved.parents):
        if (candidate / "TRACKER.json").is_file():
            return candidate
    return resolved


def parse_tracker_text(raw: str) -> dict[str, Any]:
    data = json.loads(raw.lstrip("\ufeff"))
    if not isinstance(data, dict):
        raise ValueError("TRACKER.json root must be a JSON object")
    productions = data.get("productions", [])
    if not isinstance(productions, list):
        raise ValueError("TRACKER.json 'productions' must be a list")
    return data


def extract_topic_hint(episode_markdown: str | None, fallback: str = "") -> str:
    if not episode_markdown:
        return fallback
    heading = ""
    for line in episode_markdown.splitlines():
        topic_match = TOPIC_LINE_RE.match(line)
        if topic_match:
            return topic_match.group(1).strip()
        if not heading:
            head_match = HEADING_RE.match(line)
            if head_match:
                heading = head_match.group(1).strip()
    return heading or fallback


def _entry_from_tracker_row(
    row: dict[str, Any],
    *,
    source: str,
    pr_number: int | None = None,
    pr_title: str | None = None,
    pr_url: str | None = None,
    head_branch: str | None = None,
) -> InventoryEntry | None:
    slug = str(row.get("slug") or "").strip()
    if not slug:
        return None
    board_raw = row.get("board")
    board = str(board_raw).strip() if board_raw is not None and str(board_raw).strip() else None
    return InventoryEntry(
        slug=slug,
        topic=str(row.get("topic") or "").strip(),
        board=board,
        stage=str(row.get("stage") or "").strip() or None,
        status=str(row.get("status") or "").strip() or None,
        source=source,
        path=str(row.get("path") or f"productions/{slug}").strip(),
        pr_number=pr_number,
        pr_title=pr_title,
        pr_url=pr_url,
        head_branch=head_branch,
    )


def _git_show_text(root: Path, rev_path: str, runner: CommandRunner) -> str | None:
    proc = runner(["git", "show", rev_path], root)
    if proc.returncode != 0:
        return None
    return proc.stdout


def _git_commit_exists(root: Path, oid: str, runner: CommandRunner) -> bool:
    if not oid:
        return False
    proc = runner(["git", "cat-file", "-e", f"{oid}^{{commit}}"], root)
    return proc.returncode == 0


def _collect_local(root: Path, warnings: list[str]) -> tuple[list[InventoryEntry], dict[str, dict[str, Any]]]:
    entries: list[InventoryEntry] = []
    tracker_rows: dict[str, dict[str, Any]] = {}
    tracker_path = root / "TRACKER.json"
    if tracker_path.is_file():
        try:
            data = parse_tracker_text(tracker_path.read_text(encoding="utf-8-sig"))
            for row in data.get("productions", []):
                if not isinstance(row, dict):
                    continue
                entry = _entry_from_tracker_row(row, source="local_tracker")
                if entry:
                    entries.append(entry)
                    tracker_rows[entry.slug] = row
        except (OSError, ValueError, json.JSONDecodeError) as exc:
            warnings.append(f"failed to parse local TRACKER.json: {exc}")
    else:
        warnings.append(f"local TRACKER.json not found at {tracker_path}")

    prod_root = root / "productions"
    if prod_root.is_dir():
        for child in sorted(prod_root.iterdir(), key=lambda p: p.name):
            if not child.is_dir() or child.name in tracker_rows:
                continue
            episode_path = child / "EPISODE.md"
            episode_text = episode_path.read_text(encoding="utf-8-sig", errors="replace") if episode_path.is_file() else None
            entries.append(
                InventoryEntry(
                    slug=child.name,
                    topic=extract_topic_hint(episode_text, fallback="(untracked local production folder)"),
                    board=None,
                    stage=None,
                    status="untracked",
                    source="local_untracked",
                    path=f"productions/{child.name}",
                )
            )
    return entries, tracker_rows


def _collect_origin_main(
    root: Path,
    local_rows: dict[str, dict[str, Any]],
    *,
    allow_fetch: bool,
    runner: CommandRunner,
    warnings: list[str],
) -> tuple[list[InventoryEntry], dict[str, dict[str, Any]]]:
    entries: list[InventoryEntry] = []
    origin_rows: dict[str, dict[str, Any]] = {}

    if allow_fetch:
        fetch_proc = runner(["git", "fetch", "--quiet", "origin", "main"], root)
        if fetch_proc.returncode != 0:
            err = (fetch_proc.stderr or fetch_proc.stdout or "git fetch origin main failed").strip()
            warnings.append(f"origin/main fetch skipped or failed ({err}); using cached ref if present")

    raw_tracker = _git_show_text(root, "origin/main:TRACKER.json", runner)
    if raw_tracker is None:
        warnings.append("origin/main:TRACKER.json unavailable; skipped remote main comparison")
        return entries, origin_rows

    try:
        data = parse_tracker_text(raw_tracker)
    except (ValueError, json.JSONDecodeError) as exc:
        warnings.append(f"failed to parse origin/main:TRACKER.json: {exc}")
        return entries, origin_rows

    for row in data.get("productions", []):
        if not isinstance(row, dict):
            continue
        slug = str(row.get("slug") or "").strip()
        if not slug:
            continue
        origin_rows[slug] = row
        local_row = local_rows.get(slug)
        if local_row != row:
            entry = _entry_from_tracker_row(row, source="origin_main")
            if entry:
                entries.append(entry)

    tree_proc = runner(["git", "ls-tree", "-d", "--name-only", "origin/main:productions"], root)
    if tree_proc.returncode == 0:
        for folder in sorted(line.strip() for line in tree_proc.stdout.splitlines() if line.strip()):
            if folder in origin_rows or folder in local_rows:
                continue
            ep_text = _git_show_text(root, f"origin/main:productions/{folder}/EPISODE.md", runner)
            entries.append(
                InventoryEntry(
                    slug=folder,
                    topic=extract_topic_hint(ep_text, fallback="(untracked production folder on origin/main)"),
                    board=None,
                    stage=None,
                    status="untracked",
                    source="origin_main_untracked",
                    path=f"productions/{folder}",
                )
            )
    return entries, origin_rows


def _touched_production_slugs(files: list[dict[str, Any]]) -> list[str]:
    seen: list[str] = []
    for item in files:
        if not isinstance(item, dict):
            continue
        path = str(item.get("path") or "")
        match = PRODUCTION_PATH_RE.match(path)
        if match:
            slug = match.group(1)
            if slug not in seen:
                seen.append(slug)
    return seen


def _resolve_pr_ref(
    root: Path,
    pr_number: int,
    head_oid: str,
    *,
    allow_fetch: bool,
    runner: CommandRunner,
) -> str | None:
    if head_oid and _git_commit_exists(root, head_oid, runner):
        return head_oid
    if not allow_fetch:
        return None
    fetch_proc = runner(["git", "fetch", "--quiet", "origin", f"pull/{pr_number}/head"], root)
    if fetch_proc.returncode == 0:
        if head_oid and _git_commit_exists(root, head_oid, runner):
            return head_oid
        return "FETCH_HEAD"
    return None


def _collect_open_prs(
    root: Path,
    baseline_rows: dict[str, dict[str, Any]],
    *,
    allow_fetch: bool,
    runner: CommandRunner,
    warnings: list[str],
) -> list[InventoryEntry]:
    entries: list[InventoryEntry] = []
    gh_proc = runner(
        [
            "gh",
            "pr",
            "list",
            "--state",
            "open",
            "--limit",
            "100",
            "--json",
            "number,title,headRefName,headRefOid,url,files",
        ],
        root,
    )
    if gh_proc.returncode != 0:
        err = (gh_proc.stderr or gh_proc.stdout or "gh pr list failed").strip()
        warnings.append(f"open PR check unavailable ({err})")
        return entries

    try:
        prs = json.loads(gh_proc.stdout or "[]")
    except json.JSONDecodeError as exc:
        warnings.append(f"failed to parse gh pr list JSON: {exc}")
        return entries

    if not isinstance(prs, list):
        return entries

    for pr in prs:
        if not isinstance(pr, dict):
            continue
        pr_number = pr.get("number")
        if not isinstance(pr_number, int):
            continue
        pr_title = str(pr.get("title") or "").strip() or None
        pr_url = str(pr.get("url") or "").strip() or None
        head_branch = str(pr.get("headRefName") or "").strip() or None
        head_oid = str(pr.get("headRefOid") or "").strip()
        files = pr.get("files") if isinstance(pr.get("files"), list) else []

        touched_tracker = any(isinstance(f, dict) and f.get("path") == "TRACKER.json" for f in files)
        touched_slugs = _touched_production_slugs(files)
        if not touched_tracker and not touched_slugs:
            continue

        pr_ref = _resolve_pr_ref(root, pr_number, head_oid, allow_fetch=allow_fetch, runner=runner)
        added_slugs_in_pr: set[str] = set()

        if pr_ref and touched_tracker:
            raw_tracker = _git_show_text(root, f"{pr_ref}:TRACKER.json", runner)
            if raw_tracker is not None:
                try:
                    data = parse_tracker_text(raw_tracker)
                    for row in data.get("productions", []):
                        if not isinstance(row, dict):
                            continue
                        slug = str(row.get("slug") or "").strip()
                        if not slug:
                            continue
                        if slug not in baseline_rows or (slug in touched_slugs and baseline_rows.get(slug) != row):
                            entry = _entry_from_tracker_row(
                                row,
                                source="open_pr",
                                pr_number=pr_number,
                                pr_title=pr_title,
                                pr_url=pr_url,
                                head_branch=head_branch,
                            )
                            if entry:
                                entries.append(entry)
                                added_slugs_in_pr.add(slug)
                except (ValueError, json.JSONDecodeError) as exc:
                    warnings.append(f"PR #{pr_number} TRACKER.json parse failed: {exc}")

        for slug in touched_slugs:
            if slug in added_slugs_in_pr:
                continue
            ep_text = _git_show_text(root, f"{pr_ref}:productions/{slug}/EPISODE.md", runner) if pr_ref else None
            topic_hint = extract_topic_hint(ep_text, fallback=pr_title or f"(touched in PR #{pr_number})")
            entries.append(
                InventoryEntry(
                    slug=slug,
                    topic=topic_hint,
                    board=None,
                    stage=None,
                    status="open_pr_files",
                    source="open_pr",
                    path=f"productions/{slug}",
                    pr_number=pr_number,
                    pr_title=pr_title,
                    pr_url=pr_url,
                    head_branch=head_branch,
                )
            )
    return entries


def _matches_board(entry: InventoryEntry, board_filter: str | None) -> bool:
    if not board_filter:
        return True
    # Keep unknown-board entries from untracked folders/PRs visible so slug collisions are never hidden.
    return entry.board == board_filter or entry.board is None


def collect_inventory(
    root: Path,
    *,
    board: str | None = None,
    allow_fetch: bool = True,
    offline: bool = False,
    runner: CommandRunner | None = None,
) -> InventoryResult:
    active_runner = runner or _default_runner
    warnings: list[str] = []
    local_entries, local_rows = _collect_local(root, warnings)

    all_entries = list(local_entries)
    baseline_rows = dict(local_rows)

    if not offline:
        origin_entries, origin_rows = _collect_origin_main(
            root,
            local_rows,
            allow_fetch=allow_fetch,
            runner=active_runner,
            warnings=warnings,
        )
        all_entries.extend(origin_entries)
        baseline_rows.update(origin_rows)

        pr_entries = _collect_open_prs(
            root,
            baseline_rows,
            allow_fetch=allow_fetch,
            runner=active_runner,
            warnings=warnings,
        )
        all_entries.extend(pr_entries)
    else:
        warnings.append("offline mode enabled: skipped origin/main and open PR checks")

    filtered = [entry for entry in all_entries if _matches_board(entry, board)]
    counts: dict[str, int] = {}
    for entry in filtered:
        counts[entry.source] = counts.get(entry.source, 0) + 1

    return InventoryResult(
        root=str(root),
        board_filter=board,
        entries=filtered,
        warnings=warnings,
        counts_by_source=counts,
    )


def find_matches(entries: list[InventoryEntry], query: str) -> list[InventoryEntry]:
    tokens = [tok for tok in re.split(r"[^a-z0-9]+", query.lower()) if len(tok) >= 2]
    if not tokens:
        return []
    hits: list[InventoryEntry] = []
    for entry in entries:
        haystack = " ".join(
            part for part in (entry.slug, entry.topic, entry.board or "", entry.pr_title or "") if part
        ).lower()
        if any(tok in haystack for tok in tokens):
            hits.append(entry)
    return hits


def format_text_report(result: InventoryResult, *, check_query: str | None = None) -> str:
    lines = [f"Topic inventory for {result.root}"]
    if result.board_filter:
        lines.append(f"Board filter: {result.board_filter} (entries with unknown board kept to guard slug uniqueness)")
    if result.counts_by_source:
        summary = ", ".join(f"{src}={cnt}" for src, cnt in sorted(result.counts_by_source.items()))
        lines.append(f"Counts: {summary}")
    else:
        lines.append("Counts: 0 entries")

    if result.warnings:
        lines.append("Warnings:")
        for warning in result.warnings:
            lines.append(f"  - {warning}")

    if check_query:
        matches = find_matches(result.entries, check_query)
        lines.append(f"Matches for {check_query!r} ({len(matches)}):")
        for entry in matches:
            lines.append(_format_entry_line(entry))

    remote_or_pr = [e for e in result.entries if e.source != "local_tracker"]
    if remote_or_pr:
        lines.append(f"Additional entries outside local TRACKER.json ({len(remote_or_pr)}):")
        for entry in remote_or_pr:
            lines.append(_format_entry_line(entry))

    local_entries = [e for e in result.entries if e.source == "local_tracker"]
    lines.append(f"Local TRACKER.json entries ({len(local_entries)}):")
    for entry in local_entries:
        lines.append(_format_entry_line(entry))

    return "\n".join(lines)


def _format_entry_line(entry: InventoryEntry) -> str:
    board_label = entry.board or "unknown-board"
    state = f"{entry.stage or '-'}:{entry.status or '-'}"
    pr_note = f" [PR #{entry.pr_number} {entry.head_branch or ''} {entry.pr_url or ''}]".strip() if entry.pr_number else ""
    suffix = f" {pr_note}" if pr_note else ""
    return f"  - [{entry.source}] {entry.slug} ({board_label}, {state}) — {entry.topic}{suffix}"


def _build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="List known production topics across local checkout, origin/main, and open PRs."
    )
    parser.add_argument("--root", type=Path, default=Path("."), help="Workspace path (defaults to current directory).")
    parser.add_argument("--board", default=None, help="Optional board slug filter.")
    parser.add_argument("--check", default=None, help="Optional topic or slug keyword query to highlight potential overlaps.")
    parser.add_argument("--no-fetch", action="store_true", help="Skip git fetch commands and use cached refs only.")
    parser.add_argument("--offline", action="store_true", help="Skip both git fetch and GitHub PR queries.")
    parser.add_argument("--json", action="store_true", help="Output machine-readable JSON.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = _build_parser().parse_args(argv)
    root = find_project_root(args.root)
    result = collect_inventory(
        root,
        board=args.board,
        allow_fetch=not args.no_fetch,
        offline=args.offline,
    )
    if args.json:
        payload = result.to_dict()
        if args.check:
            payload["matches"] = [asdict(entry) for entry in find_matches(result.entries, args.check)]
        print(json.dumps(payload, indent=2, ensure_ascii=False))
    else:
        print(format_text_report(result, check_query=args.check))
    return 0


if __name__ == "__main__":
    sys.exit(main())
