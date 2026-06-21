"""app.py — FastAPI app. Port of server/index.js (zero-dep Node http → FastAPI).

  GET  /api/health   → liveness
  GET  /api/prs      → latest ~/prtracker snapshot, mapped to the web UI shape
  POST /api/run      → kick a real `prtracker run` in the background (202)
  *                  → serves web/dist/ in production (SPA fallback), 503 if absent

Response shapes and status codes are kept byte-for-byte with the Node server
(202 {started}, 503 {error:"web_not_built"}, 404 {error:"not_found"}, …) so the
web app needs no changes. In dev the Vite server proxies /api here.
"""

from __future__ import annotations

import os
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import unquote

from fastapi import FastAPI, Request
from fastapi.responses import FileResponse, JSONResponse

from .. import storage
from ..presenter import to_client_payload

# repo root: backend/prtracker/server/app.py → parents[3]. Override with PRTRACKER_WEB_DIST.
_DIST = Path(os.environ.get("PRTRACKER_WEB_DIST") or (Path(__file__).resolve().parents[3] / "web" / "dist"))


def _latest_run_at() -> str | None:
    p = storage.latest_snapshot_path()
    if not p:
        return None
    try:
        return datetime.fromtimestamp(p.stat().st_mtime, timezone.utc).isoformat()
    except OSError:
        return None


def create_app() -> FastAPI:
    # docs disabled: this is an app backend, not a public API surface.
    app = FastAPI(title="prtracker", docs_url=None, redoc_url=None, openapi_url=None)

    @app.get("/api/health")
    def health():
        return {"ok": True, "phase": 1, "name": "prtracker"}

    @app.get("/api/prs")
    def prs():
        # Latest ~/prtracker snapshot, mapped to the web UI shape. Empty payload
        # (prs: []) until `prtracker run` has produced a snapshot.
        entries = storage.load_latest_snapshot()
        cfg = storage.load_config()
        payload = to_client_payload(
            entries,
            datetime.now(timezone.utc).isoformat(),
            {"org": cfg["owner"], "runAt": _latest_run_at()},
        )
        return payload

    @app.post("/api/run")
    def run():
        # Kick a real run in the background and return immediately; the client
        # polls GET /api/prs for the fresh snapshot. Heavy + slow — fire-and-forget.
        subprocess.Popen(
            [sys.executable, "-m", "prtracker", "run"],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )
        return JSONResponse(status_code=202, content={"started": True})

    # Any other /api/* route → 404 JSON (matches the Node server).
    @app.api_route("/api/{rest:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH"])
    def api_not_found(rest: str):
        return JSONResponse(status_code=404, content={"error": "not_found", "path": f"/api/{rest}"})

    # Static: serve web/dist (production), SPA fallback to index.html.
    @app.get("/{full_path:path}")
    def static_files(full_path: str):
        if not _DIST.exists():
            return JSONResponse(
                status_code=503,
                content={
                    "error": "web_not_built",
                    "hint": "Run `npm --prefix web run dev` (dev) or `npm --prefix web run build` (prod).",
                },
            )
        rel = unquote(full_path) or "index.html"
        target = (_DIST / rel).resolve()
        if not str(target).startswith(str(_DIST.resolve())):
            return JSONResponse(status_code=403, content={"error": "forbidden"})
        if not target.exists() or target.is_dir():
            target = _DIST / "index.html"
        return FileResponse(target)

    return app


# Module-level app for `uvicorn prtracker.server.app:app`.
app = create_app()
