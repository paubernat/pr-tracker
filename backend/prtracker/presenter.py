"""presenter.py — pure mappers from a snapshot entry (the CLI's on-disk shape) to
the web UI shape (the `window.PRT_DATA` contract in web/public/ds/data.js).

Port of engine/presenter.js. No I/O, no gh, no Claude — just shaping, so it's
trivially unit-testable. The HTTP service uses this for GET /api/prs. Stdlib only.

The output shape must stay byte-identical to the JS version (the React app already
consumes it). Snapshot entry / UI shape are documented in engine/presenter.js.
"""

from __future__ import annotations

import re
from datetime import datetime

_BOT_RE = re.compile(r"\[bot\]\s*$", re.IGNORECASE)


# "renovate[bot]" / "github-actions[bot]" → True.
def is_bot(author) -> bool:
    return isinstance(author, str) and bool(_BOT_RE.search(author.strip()))


# "lookiero/buying-recommendation" → "buying-recommendation". Already-short stays.
def short_repo(repository) -> str:
    if not repository:
        return ""
    i = repository.find("/")
    return repository if i == -1 else repository[i + 1 :]


def _parse_ms(iso) -> float | None:
    if not isinstance(iso, str) or not iso:
        return None
    try:
        return datetime.fromisoformat(iso).timestamp() * 1000
    except ValueError:
        return None


# ISO timestamp → compact age string ("today" | "1d" | "26d"), relative to now_iso.
def relative_age(from_iso, now_iso) -> str:
    frm = _parse_ms(from_iso)
    now = _parse_ms(now_iso)
    if frm is None or now is None:
        return ""
    days = int((now - frm) // 86400000)
    if days <= 0:
        return "today"
    return f"{days}d"


# gh's statusCheckRollup (array of check runs / status contexts) → {passed,failed,pending}.
# Handles both shapes: check runs have status/conclusion; status contexts have state.
_FAIL = {"FAILURE", "TIMED_OUT", "CANCELLED", "ERROR", "ACTION_REQUIRED", "STARTUP_FAILURE"}


def checks_from_rollup(rollup) -> dict:
    out = {"passed": 0, "failed": 0, "pending": 0}
    if not isinstance(rollup, list):
        return out
    for c in rollup:
        status = str(c.get("status") or "").upper()  # check-run: QUEUED|IN_PROGRESS|COMPLETED
        concl = str(c.get("conclusion") or c.get("state") or "").upper()
        if status and status != "COMPLETED":
            out["pending"] += 1
            continue
        if not status and (concl == "PENDING" or concl == ""):
            out["pending"] += 1
            continue
        if concl in _FAIL:
            out["failed"] += 1
        else:
            out["passed"] += 1  # SUCCESS / NEUTRAL / SKIPPED / unknown-completed → benign
    return out


# Today we only track open PRs (the run searches --state open); draft is the one
# distinction. Merged/closed tracking is a later enhancement — honored if present.
def state_of(entry) -> str:
    if entry.get("state"):
        return entry["state"]
    return "draft" if entry.get("is_draft") else "open"


def to_client_pr(entry, now_iso) -> dict:
    labels = entry.get("labels")
    risks = entry.get("risks")
    return {
        "id": entry.get("pr_number"),
        "repo": short_repo(entry.get("repository")),
        "state": state_of(entry),
        "branch": entry.get("branch") or "",
        "base": entry.get("base") or "main",
        "title": entry.get("title") or "",
        "author": entry.get("author") or "",
        "bot": is_bot(entry.get("author")),
        "created": str(entry.get("created_at") or "")[:10],
        "age": relative_age(entry.get("created_at"), now_iso),
        "adds": entry.get("additions") or 0,
        "dels": entry.get("deletions") or 0,
        "files": entry.get("changed_files") or 0,
        "labels": labels if isinstance(labels, list) else [],
        "summary": entry.get("what_it_does") or "",
        "suggestions": entry.get("suggestions") or "",
        "latest_changes": entry.get("latest_changes") or "",
        "risks": risks if isinstance(risks, list) else [],  # Phase 2 fills this
        "checks": entry.get("checks") or {"passed": 0, "failed": 0, "pending": 0},
        "inline": entry.get("inline") or 0,
        "url": entry.get("url") or "",
        "status": entry.get("status") or "",
        "head_oid": entry.get("head_oid") or "",
    }


# Full payload matching window.PRT_DATA: { org, run, repos, prs }.
# meta: { org, runAt } — runAt is the latest snapshot's timestamp (ISO) or None.
def to_client_payload(entries, now_iso, meta: dict | None = None) -> dict:
    meta = meta or {}
    lst = entries if isinstance(entries, list) else []
    prs = [to_client_pr(e, now_iso) for e in lst]

    # Per-repo open counts, ordered by count desc then name.
    counts: dict[str, int] = {}
    for e in lst:
        r = short_repo(e.get("repository"))
        if r:
            counts[r] = counts.get(r, 0) + 1
    repos = sorted(
        ({"name": name, "open": open_} for name, open_ in counts.items()),
        key=lambda x: (-x["open"], x["name"]),
    )

    # "summaries" = PRs that actually called Claude last run (new|updated). Cost
    # isn't tracked yet → None; the UI omits it when null.
    calls = sum(1 for e in lst if e.get("status") and e.get("status") != "unchanged")

    return {
        "org": meta.get("org") or "",
        "run": {"at": meta.get("runAt") or None, "calls": calls, "cost": None},
        "repos": repos,
        "prs": prs,
    }
