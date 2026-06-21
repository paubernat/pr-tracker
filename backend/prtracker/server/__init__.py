"""prtracker.server — the FastAPI layer between the web app and the engine.

Port of server/index.js. Same `/api` contract, same state dir, so the React app
in web/ is untouched (docs/architecture.md). Later phases add the /api/ai/* family
(docs/agentic-layer.md) under routes/.
"""

from .app import create_app

__all__ = ["create_app"]
