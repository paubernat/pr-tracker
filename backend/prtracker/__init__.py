"""prtracker — track an org's open GitHub PRs by snapshots.

The importable backend: the "dumb" file/state model (storage), the pure
snapshot → web-UI-shape mappers (presenter), and the gh glue (gh). The paid-API
LangGraph agent layer (docs/agentic-layer.md) lands under `prtracker.agents`.

Port of engine/index.js — re-exports the storage + presenter surface so callers
can `from prtracker import load_config, to_client_payload, …`.
"""

from .presenter import (
    checks_from_rollup,
    is_bot,
    relative_age,
    short_repo,
    state_of,
    to_client_payload,
    to_client_pr,
)
from .storage import (
    DEFAULT_OWNER,
    SNAPSHOT_RE,
    base_dir,
    config_path,
    data_dir,
    ensure_data_dir,
    list_snapshots,
    latest_snapshot_path,
    load_config,
    load_latest_snapshot,
    load_snapshot,
    save_config,
    snapshot_filename,
    write_snapshot,
)

__all__ = [
    "DEFAULT_OWNER", "SNAPSHOT_RE", "base_dir", "config_path", "data_dir",
    "ensure_data_dir", "list_snapshots", "latest_snapshot_path", "load_config",
    "load_latest_snapshot", "load_snapshot", "save_config", "snapshot_filename",
    "write_snapshot", "checks_from_rollup", "is_bot", "relative_age",
    "short_repo", "state_of", "to_client_payload", "to_client_pr",
]
