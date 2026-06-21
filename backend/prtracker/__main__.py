"""Enable `python -m prtracker <subcommand>` (used by POST /api/run)."""

from .cli import app

if __name__ == "__main__":
    app()
