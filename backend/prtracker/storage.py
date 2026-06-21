"""storage.py — the "dumb", pure part of prtracker: config + snapshot I/O.

Port of engine/storage.js. Both the CLI (prtracker.cli) and the HTTP service
(prtracker.server) read/write the same ~/prtracker state through this module.
No `gh`, no Claude, no HTTP here — just the filesystem state model. Stdlib only.

State lives in ~/prtracker/ (outside the repo):
  config.json        { owner, repos }
  <timestamp>.json   snapshots written by `prtracker run`

Unlike the JS version (which froze BASE_DIR at module load and reloaded the module
in tests), the path helpers read PRTRACKER_HOME on every call — so tests just set
the env var and overrides take effect immediately.
"""

from __future__ import annotations

import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path

DEFAULT_OWNER = "lookiero"

# Snapshot filenames: 2026-06-18T14-30-00-123Z.json (ISO with : and . replaced by -).
SNAPSHOT_RE = re.compile(r"^\d{4}-\d{2}-\d{2}T[\d-]+Z?\.json$")


# State dir. Defaults to ~/prtracker; PRTRACKER_HOME overrides it (used by tests
# for a hermetic temp dir, and handy for pointing at an alternate state location).
def base_dir() -> Path:
    override = os.environ.get("PRTRACKER_HOME")
    return Path(override) if override else Path.home() / "prtracker"


def config_path() -> Path:
    return base_dir() / "config.json"


def data_dir() -> Path:
    return base_dir()  # snapshots <ts>.json live here too


# Persistent config: { owner, repos }. Defaults to DEFAULT_OWNER and no repos.
def load_config() -> dict:
    try:
        c = json.loads(config_path().read_text(encoding="utf8"))
        return {
            "owner": c.get("owner") or DEFAULT_OWNER,
            "repos": c["repos"] if isinstance(c.get("repos"), list) else [],
        }
    except (OSError, ValueError):
        return {"owner": DEFAULT_OWNER, "repos": []}


def save_config(cfg: dict) -> dict:
    ensure_data_dir()
    repos = cfg.get("repos")
    nxt = {
        "owner": cfg.get("owner") or DEFAULT_OWNER,
        "repos": repos if isinstance(repos, list) else [],
    }
    config_path().write_text(json.dumps(nxt, indent=2) + "\n", encoding="utf8")
    return nxt


def ensure_data_dir() -> None:
    data_dir().mkdir(parents=True, exist_ok=True)


def list_snapshots() -> list[str]:
    d = data_dir()
    if not d.exists():
        return []
    names = [f.name for f in d.iterdir() if SNAPSHOT_RE.match(f.name)]
    return sorted(names)  # lexicographic == chronological, given the ISO format


def latest_snapshot_path() -> Path | None:
    allnames = list_snapshots()
    if not allnames:
        return None
    return data_dir() / allnames[-1]


# A snapshot is a bare array of entries. Anything else (a malformed file, or a
# pre-1.0 wrapped `{generated_at,...,prs:[]}` snapshot) reads as empty — the old
# format is intentionally not supported. Returning [] keeps callers crash-safe.
def load_snapshot(file: str | os.PathLike) -> list:
    try:
        data = json.loads(Path(file).read_text(encoding="utf8"))
        return data if isinstance(data, list) else []
    except (OSError, ValueError):
        return []


# Convenience for the service: the entries of the most recent snapshot, or [].
# Always returns a list (a malformed/non-array snapshot yields []).
def load_latest_snapshot() -> list:
    p = latest_snapshot_path()
    out = load_snapshot(p) if p else []
    return out if isinstance(out, list) else []


def snapshot_filename() -> str:
    # Match the JS shape exactly: ISO with millisecond precision and a trailing Z,
    # then `:`/`.` replaced by `-` — e.g. 2026-06-19T14-30-00-123Z.json. This keeps
    # Node- and Python-written snapshots interchangeable and SNAPSHOT_RE-matching.
    now = datetime.now(timezone.utc)
    iso = now.strftime("%Y-%m-%dT%H:%M:%S.") + f"{now.microsecond // 1000:03d}" + "Z"
    return iso.replace(":", "-").replace(".", "-") + ".json"


def write_snapshot(entries: list) -> dict:
    ensure_data_dir()
    name = snapshot_filename()
    out_path = data_dir() / name
    out_path.write_text(json.dumps(entries, indent=2) + "\n", encoding="utf8")
    return {"name": name, "path": str(out_path)}
