"""cli.py — the prtracker CLI (Typer). Port of prtracker.js subcommands.

  set-repos <repo>…            Save which repos to track (~/prtracker/config.json)
  run                          Write a snapshot of the open PRs
  clean                        Delete all snapshots but the latest
  view [--sort branch|time]    Pretty-print the most recent snapshot
       [--file <ts>.json]

The "dumb" parts (list/compare/sort/files) live in code. The AI fields
(what_it_does, latest_changes, suggestions) are produced by the LangGraph agent
layer (docs/agentic-layer.md), NOT by this CLI — the legacy Spanish
`claude -p` prompts are intentionally not ported (docs/architecture.md). Until the agent
layer lands, `run` writes the full gh-sourced metadata with those fields empty.
"""

from __future__ import annotations

from pathlib import Path

import typer

from . import gh, storage
from .presenter import checks_from_rollup

app = typer.Typer(add_completion=False, help="Track an org's open GitHub PRs by snapshots.")

# ANSI colors (kept tiny; matches the legacy CLI's look).
_C = {
    "reset": "\x1b[0m", "bold": "\x1b[1m", "dim": "\x1b[2m", "red": "\x1b[31m",
    "green": "\x1b[32m", "yellow": "\x1b[33m", "cyan": "\x1b[36m",
    "magenta": "\x1b[35m", "gray": "\x1b[90m",
}


def _paint(s: str, *codes: str) -> str:
    return "".join(codes) + s + _C["reset"]


def _fail(msg: str) -> None:
    typer.echo(_paint("✖ ", _C["red"], _C["bold"]) + msg, err=True)
    raise typer.Exit(1)


# ---------------------------------------------------------------------------
# run
# ---------------------------------------------------------------------------
def _gh_meta(prev: dict | None, number: int, repo: str) -> dict:
    """Branch / head SHA / diffstat / checks from gh, with prev as fallback."""
    prev = prev or {}
    view = gh.pr_view(repo, number)

    def num(key, fallback):
        v = view.get(key)
        return v if isinstance(v, (int, float)) and not isinstance(v, bool) else fallback

    return {
        "branch": view.get("headRefName") or prev.get("branch") or "",
        "head_oid": view.get("headRefOid") or "",
        "base": view.get("baseRefName") or prev.get("base") or "main",
        "is_draft": view["isDraft"] if isinstance(view.get("isDraft"), bool) else bool(prev.get("is_draft")),
        "additions": num("additions", prev.get("additions") or 0),
        "deletions": num("deletions", prev.get("deletions") or 0),
        "changed_files": num("changedFiles", prev.get("changed_files") or 0),
        "checks": checks_from_rollup(view["statusCheckRollup"])
        if view.get("statusCheckRollup")
        else (prev.get("checks") or {"passed": 0, "failed": 0, "pending": 0}),
    }


@app.command()
def run() -> None:
    """Generate a snapshot of the org's open PRs into ~/prtracker/<ts>.json."""
    auth = gh.check_auth()
    if not auth.ok:
        _fail("gh is not authenticated or not installed.\nRun `gh auth login` and try again.")
    storage.ensure_data_dir()

    cfg = storage.load_config()
    owner, repos = cfg["owner"], cfg["repos"]
    if not repos:
        _fail("No repos configured.\nSet them with `prtracker set-repos <repo> [<repo>…]` and try again.")

    typer.echo(_paint("› ", _C["cyan"]) + "Listing open PRs…")
    try:
        prs = gh.search_open_prs(owner, repos)
    except Exception as err:  # noqa: BLE001 - surface gh failures verbatim
        _fail(f"Could not list PRs with gh:\n{err}")
        return

    prev_path = storage.latest_snapshot_path()
    prev_entries = storage.load_snapshot(prev_path) if prev_path else []
    prev_map = {f"{e.get('repository')}#{e.get('pr_number')}": e for e in prev_entries}

    def key_of(p):
        return f"{p['repository']}#{p['number']}"

    current_keys = {key_of(p) for p in prs}
    for e in prev_entries:
        k = f"{e.get('repository')}#{e.get('pr_number')}"
        if k not in current_keys:
            typer.echo(_paint("⚠ ", _C["yellow"]) + f"closed/merged since last run: {k} — {e.get('title')}")

    entries = []
    for p in prs:
        prev = prev_map.get(key_of(p))
        if not prev:
            status = "new"
        elif prev.get("updated_at") != p["updatedAt"]:
            status = "updated"
        else:
            status = "unchanged"

        if status == "unchanged":
            meta = {
                "branch": prev.get("branch") or "",
                "head_oid": prev.get("head_oid") or "",
                "base": prev.get("base") or "main",
                "is_draft": bool(prev.get("is_draft")),
                "additions": prev.get("additions") or 0,
                "deletions": prev.get("deletions") or 0,
                "changed_files": prev.get("changed_files") or 0,
                "checks": prev.get("checks") or {"passed": 0, "failed": 0, "pending": 0},
            }
            ai = {
                "what_it_does": prev.get("what_it_does") or "",
                "latest_changes": "",
                "suggestions": prev.get("suggestions") or "",
            }
        else:
            tag = _paint("NEW", _C["green"]) if status == "new" else _paint("UPD", _C["yellow"])
            typer.echo(f"  {tag} {key_of(p)} — {p['title']}")
            meta = _gh_meta(prev, p["number"], p["repository"])
            # AI fields are filled by the agent layer (docs/agentic-layer.md), not here.
            ai = {"what_it_does": "", "latest_changes": "", "suggestions": ""}

        entries.append({
            "repository": p["repository"],
            "branch": meta["branch"],
            "base": meta["base"],
            "is_draft": meta["is_draft"],
            "additions": meta["additions"],
            "deletions": meta["deletions"],
            "changed_files": meta["changed_files"],
            "checks": meta["checks"],
            "what_it_does": ai["what_it_does"],
            "latest_changes": ai["latest_changes"],
            "suggestions": ai["suggestions"],
            "pr_number": p["number"],
            "title": p["title"],
            "author": p["author"],
            "url": p["url"],
            "created_at": p["createdAt"],
            "updated_at": p["updatedAt"],
            "head_oid": meta["head_oid"],
            "status": status,
        })

    # FIFO: oldest created_at first.
    entries.sort(key=lambda e: str(e["created_at"]))
    out = storage.write_snapshot(entries)
    typer.echo(
        _paint("✔ ", _C["green"], _C["bold"])
        + f"{len(entries)} PRs · wrote {Path('~') / 'prtracker' / out['name']}"
    )


# ---------------------------------------------------------------------------
# set-repos
# ---------------------------------------------------------------------------
@app.command("set-repos")
def set_repos(repos: list[str] = typer.Argument(None, help="Repo names (without owner).")) -> None:
    """Save which repos to track, or list them when called with no args."""
    storage.ensure_data_dir()
    cfg = storage.load_config()

    if not repos:
        if cfg["repos"]:
            typer.echo(_paint("Tracked repos:", _C["bold"]))
            for r in cfg["repos"]:
                typer.echo(f"  · {cfg['owner']}/{r}")
        else:
            typer.echo(f'No repos configured — tracking the whole org "{cfg["owner"]}".')
        typer.echo(_paint("\nUsage: prtracker set-repos <repo> [<repo>…]", _C["dim"]))
        return

    repos = [r for r in repos if r]
    storage.save_config({"owner": cfg["owner"], "repos": repos})
    typer.echo(
        _paint("✔ ", _C["green"], _C["bold"])
        + f"Saved {len(repos)} repos to {Path('~') / 'prtracker' / 'config.json'}:"
    )
    for r in repos:
        typer.echo(f"  · {cfg['owner']}/{r}")


# ---------------------------------------------------------------------------
# clean
# ---------------------------------------------------------------------------
@app.command()
def clean() -> None:
    """Delete all snapshots but the most recent."""
    allnames = storage.list_snapshots()
    if len(allnames) <= 1:
        typer.echo(_paint("› ", _C["cyan"]) + f"Nothing to clean ({len(allnames)} snapshot).")
        return
    keep = allnames[-1]
    removed = 0
    for f in allnames[:-1]:
        (storage.data_dir() / f).unlink()
        removed += 1
    typer.echo(_paint("✔ ", _C["green"], _C["bold"]) + f"Deleted {removed} snapshots. Kept: {keep}")


# ---------------------------------------------------------------------------
# view
# ---------------------------------------------------------------------------
def _status_badge(status: str) -> str:
    if status == "new":
        return _paint(" NEW ", _C["green"], _C["bold"])
    if status == "updated":
        return _paint(" UPD ", _C["yellow"], _C["bold"])
    return _paint(" --- ", _C["gray"])


@app.command()
def view(
    sort: str = typer.Option("time", "--sort", help="branch | time"),
    file: str = typer.Option(None, "--file", help="A specific <ts>.json snapshot."),
) -> None:
    """Pretty-print the most recent snapshot (or --file)."""
    if file:
        path = Path(file) if Path(file).is_absolute() else storage.data_dir() / file
    else:
        path = storage.latest_snapshot_path()
    if not path or not Path(path).exists():
        _fail("No snapshot found. Run `prtracker run` first.")

    entries = storage.load_snapshot(path)
    if sort == "branch":
        entries.sort(key=lambda e: str(e.get("branch")))
    else:
        entries.sort(key=lambda e: str(e.get("created_at")))

    header = f"{Path(path).name}  ·  {len(entries)} PRs  ·  sort: {sort}"
    typer.echo("\n" + _paint(header, _C["bold"], _C["cyan"]))
    typer.echo(_paint("─" * min(len(header), 80), _C["gray"]) + "\n")

    for e in entries:
        age = str(e.get("created_at"))[:10]
        typer.echo(
            _status_badge(e.get("status"))
            + " "
            + _paint(str(e.get("repository")), _C["bold"])
            + _paint(f"#{e.get('pr_number')}", _C["gray"])
            + "  "
            + _paint(str(e.get("branch")), _C["magenta"])
        )
        typer.echo("  " + _paint(str(e.get("title")), _C["bold"]))
        typer.echo("  " + _paint(f"@{e.get('author')} · created {age} · {e.get('url')}", _C["dim"]))
        if e.get("what_it_does"):
            typer.echo("  " + _paint("What it does:", _C["cyan"]) + " " + e["what_it_does"])
        if e.get("latest_changes") and e.get("latest_changes") != "New PR":
            typer.echo("  " + _paint("Latest changes:", _C["yellow"]) + " " + e["latest_changes"])
        if e.get("suggestions"):
            typer.echo("  " + _paint("Suggestions:", _C["green"]) + " " + e["suggestions"])
        typer.echo("")


if __name__ == "__main__":
    app()
