"""gh.py — thin wrappers around the GitHub CLI (`gh`).

Port of the `gh` glue from prtracker.js (`sh`/`shSafe`/`ghJson` + the search/view/
diff/compare calls). The backend shells out to `gh` — auth (`repo` + `read:org`
scopes) is already solved by the CLI, so we don't reintroduce a token path
(docs/architecture.md). Stdlib only (subprocess).
"""

from __future__ import annotations

import json
import subprocess
from dataclasses import dataclass

SEARCH_LIMIT = 200
DIFF_MAX_CHARS = 60000  # clip large diffs before handing them to an AI layer
GH_TIMEOUT_S = 120


@dataclass
class ShResult:
    ok: bool
    stdout: str
    stderr: str


def _sh(cmd: str, args: list[str], input_: str | None = None, timeout: int | None = None) -> str:
    """Run a command, return stdout, raise CalledProcessError on non-zero exit."""
    proc = subprocess.run(
        [cmd, *args],
        input=input_,
        capture_output=True,
        text=True,
        timeout=timeout,
        check=True,
    )
    return proc.stdout


def sh_safe(cmd: str, args: list[str], input_: str | None = None, timeout: int | None = None) -> ShResult:
    """Like _sh but returns ShResult(ok, stdout, stderr) instead of raising."""
    try:
        out = _sh(cmd, args, input_=input_, timeout=timeout)
        return ShResult(True, out, "")
    except subprocess.CalledProcessError as err:
        return ShResult(False, err.stdout or "", err.stderr or str(err))
    except (OSError, subprocess.TimeoutExpired) as err:
        return ShResult(False, "", str(err))


def gh_json(args: list[str]):
    return json.loads(_sh("gh", args, timeout=GH_TIMEOUT_S))


def truncate(text: str, max_chars: int = DIFF_MAX_CHARS) -> str:
    if not text:
        return ""
    if len(text) <= max_chars:
        return text
    return text[:max_chars] + f"\n… [truncated, {len(text) - max_chars} chars omitted]"


# --- preflight ------------------------------------------------------------

def check_auth() -> ShResult:
    """gh authenticated? (`repo` + `read:org` scopes expected.)"""
    return sh_safe("gh", ["auth", "status"])


# --- queries --------------------------------------------------------------

def search_open_prs(owner: str, repos: list[str], limit: int = SEARCH_LIMIT) -> list[dict]:
    """Open PRs across the configured repos, normalized to the run's working shape."""
    args = [
        "search", "prs",
        "--state", "open",
        "--limit", str(limit),
        "--json", "number,title,repository,author,createdAt,updatedAt,url",
    ]
    for r in repos:
        args += ["--repo", f"{owner}/{r}"]
    raw = gh_json(args)
    out = []
    for p in raw:
        repository = ""
        if isinstance(p.get("repository"), dict):
            repository = p["repository"].get("nameWithOwner") or p["repository"].get("name") or ""
        author = ""
        if isinstance(p.get("author"), dict):
            author = p["author"].get("login") or ""
        out.append({
            "number": p.get("number"),
            "title": p.get("title"),
            "repository": repository,
            "author": author,
            "url": p.get("url"),
            "createdAt": p.get("createdAt"),
            "updatedAt": p.get("updatedAt"),
        })
    return out


# The metadata fields the rail/header need — all from gh, no AI calls.
PR_VIEW_FIELDS = (
    "headRefName,headRefOid,baseRefName,isDraft,additions,deletions,"
    "changedFiles,statusCheckRollup,comments,reviews"
)


def pr_view(repo: str, number: int) -> dict:
    """gh pr view → dict (branch, head SHA, base, diffstat, checks, comments, reviews)."""
    res = sh_safe("gh", [
        "pr", "view", str(number), "--repo", repo, "--json", PR_VIEW_FIELDS,
    ])
    if not res.ok:
        return {}
    try:
        return json.loads(res.stdout)
    except ValueError:
        return {}


def pr_diff(repo: str, number: int) -> str:
    """Full unified diff for a PR (clipped). Used by the AI layer, not the snapshot."""
    res = sh_safe("gh", ["pr", "diff", str(number), "--repo", repo])
    return truncate(res.stdout if res.ok else "")


def compare(repo: str, base_oid: str, head_oid: str) -> dict | None:
    """`gh api repos/{repo}/compare/{base}...{head}` → parsed JSON, or None."""
    res = sh_safe("gh", ["api", f"repos/{repo}/compare/{base_oid}...{head_oid}"])
    if not res.ok:
        return None
    try:
        return json.loads(res.stdout)
    except ValueError:
        return None
