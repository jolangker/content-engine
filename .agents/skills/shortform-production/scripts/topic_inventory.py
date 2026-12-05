"""Collect known shortform productions across the shared Turso tracker DB, local folders, origin/main, and open PRs."""
from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass, field
import json
from pathlib import Path
import re
import subprocess
import sys
from typing import Any, Callable

_SCRIPTS_DIR = str(Path(__file__).resolve().parent)
if _SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, _SCRIPTS_DIR)
import env_loader
import tracker_db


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
    claimed_by: str | None = None
    claim_expires_at: str | None = None
    claim_active: bool = False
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
    return env_loader.find_project_root(start)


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


def _entry_from_db_row(row: dict[str, Any], *, source: str = "tracker_db") -> InventoryEntry | None:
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
        claimed_by=str(row.get("claimed_by") or "").strip() or None,
        claim_expires_at=str(row.get("claim_expires_at") or "").strip() or None,
        claim_active=bool(row.get("claim_active")),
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


def _collect_tracker_db(
    root: Path,
    warnings: list[str],
    *,
    db_url: str | None = None,
) -> tuple[list[InventoryEntry], dict[str, dict[str, Any]]]:
    entries: list[InventoryEntry] = []
    db_rows: dict[str, dict[str, Any]] = {}
    try:
        with tracker_db.open_tracker(root, db_url=db_url) as db:
            for row in db.list_productions():
                entry = _entry_from_db_row(row, source="tracker_db")
                if entry:
                    entries.append(entry)
                    db_rows[entry.slug] = row
    except tracker_db.TrackerDBError as exc:
        warnings.append(f"tracker DB unavailable: {exc}")
    return entries, db_rows


def _collect_local_untracked(root: Path, known_slugs: set[str]) -> list[InventoryEntry]:
    entries: list[InventoryEntry] = []
    prod_root = root / "productions"
    if prod_root.is_dir():
        for child in sorted(prod_root.iterdir(), key=lambda p: p.name):
            if not child.is_dir() or child.name in known_slugs:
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
    return entries


def _collect_origin_main_untracked(
    root: Path,
    known_slugs: set[str],
    *,
    allow_fetch: bool,
    runner: CommandRunner,
    warnings: list[str],
) -> list[InventoryEntry]:
    entries: list[InventoryEntry] = []
    if allow_fetch:
        fetch_proc = runner(["git", "fetch", "--quiet", "origin", "main"], root)
        if fetch_proc.returncode != 0:
            err = (fetch_proc.stderr or fetch_proc.stdout or "git fetch origin main failed").strip()
            warnings.append(f"origin/main fetch skipped or failed ({err}); using cached ref if present")

    tree_proc = runner(["git", "ls-tree", "-d", "--name-only", "origin/main:productions"], root)
    if tree_proc.returncode != 0:
        warnings.append("origin/main:productions unavailable; skipped remote folder scan")
        return entries

    for folder in sorted(line.strip() for line in tree_proc.stdout.splitlines() if line.strip()):
        if folder in known_slugs:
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
    return entries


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
    known_slugs: set[str],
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

        touched_slugs = _touched_production_slugs(files)
        unregistered_slugs = [slug for slug in touched_slugs if slug not in known_slugs]
        if not unregistered_slugs:
            continue

        pr_ref = _resolve_pr_ref(root, pr_number, head_oid, allow_fetch=allow_fetch, runner=runner)
        for slug in unregistered_slugs:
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
    db_url: str | None = None,
    allow_fetch: bool = True,
    offline: bool = False,
    runner: CommandRunner | None = None,
) -> InventoryResult:
    active_runner = runner or _default_runner
    warnings: list[str] = []

    db_entries, db_rows = _collect_tracker_db(root, warnings, db_url=db_url)
    known_slugs = set(db_rows.keys())

    all_entries = list(db_entries)
    local_untracked = _collect_local_untracked(root, known_slugs)
    all_entries.extend(local_untracked)
    known_slugs.update(entry.slug for entry in local_untracked)

    if not offline:
        origin_untracked = _collect_origin_main_untracked(
            root,
            known_slugs,
            allow_fetch=allow_fetch,
            runner=active_runner,
            warnings=warnings,
        )
        all_entries.extend(origin_untracked)
        known_slugs.update(entry.slug for entry in origin_untracked)

        pr_entries = _collect_open_prs(
            root,
            set(db_rows.keys()),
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

    active_claims = [e for e in result.entries if e.claim_active]
    if active_claims:
        lines.append(f"Active topic claims ({len(active_claims)}):")
        for entry in active_claims:
            lines.append(_format_entry_line(entry))

    extra = [e for e in result.entries if e.source != "tracker_db"]
    if extra:
        lines.append(f"Additional untracked entries outside tracker DB ({len(extra)}):")
        for entry in extra:
            lines.append(_format_entry_line(entry))

    db_entries = [e for e in result.entries if e.source == "tracker_db"]
    lines.append(f"Tracker DB entries ({len(db_entries)}):")
    for entry in db_entries:
        lines.append(_format_entry_line(entry))

    return "\n".join(lines)


def _format_entry_line(entry: InventoryEntry) -> str:
    board_label = entry.board or "unknown-board"
    state = f"{entry.stage or '-'}:{entry.status or '-'}"
    claim_note = (
        f" [CLAIMED by {entry.claimed_by} until {entry.claim_expires_at}]"
        if entry.claim_active
        else ""
    )
    pr_note = f" [PR #{entry.pr_number} {entry.head_branch or ''} {entry.pr_url or ''}]".strip() if entry.pr_number else ""
    suffix = f"{claim_note}{' ' + pr_note if pr_note else ''}"
    return f"  - [{entry.source}] {entry.slug} ({board_label}, {state}){suffix} — {entry.topic}"


def _build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="List known production topics across the shared Turso tracker DB, local folders, origin/main, and open PRs."
    )
    parser.add_argument("--root", type=Path, default=Path("."), help="Workspace path (defaults to current directory).")
    parser.add_argument("--board", default=None, help="Optional board slug filter.")
    parser.add_argument("--db-url", default=None, help="Optional override for TURSO_DATABASE_URL.")
    parser.add_argument("--check", default=None, help="Optional topic or slug keyword query to highlight potential overlaps.")
    parser.add_argument("--no-fetch", action="store_true", help="Skip git fetch commands and use cached refs only.")
    parser.add_argument("--offline", action="store_true", help="Skip git fetch and GitHub PR queries (still reads tracker DB).")
    parser.add_argument("--json", action="store_true", help="Output machine-readable JSON.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = _build_parser().parse_args(argv)
    root = find_project_root(args.root)
    result = collect_inventory(
        root,
        board=args.board,
        db_url=args.db_url,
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
