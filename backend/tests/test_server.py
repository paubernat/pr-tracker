"""Tests for the FastAPI service. Port of test/server.test.js. Drives the app with
Starlette's TestClient. Hermetic via PRTRACKER_HOME → a tmp_path with one snapshot."""

import pytest
from fastapi.testclient import TestClient

from prtracker import storage
from prtracker.server import create_app

SEED = [{"repository": "acme/x", "pr_number": 7, "title": "seed PR", "author": "octo[bot]", "status": "new"}]


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setenv("PRTRACKER_HOME", str(tmp_path))
    storage.write_snapshot(SEED)
    return TestClient(create_app())


def test_health_ok(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    body = res.json()
    assert body["ok"] is True
    assert body["name"] == "prtracker"


def test_prs_latest_snapshot_mapped(client):
    res = client.get("/api/prs")
    assert res.status_code == 200
    body = res.json()
    assert isinstance(body["prs"], list) and len(body["prs"]) == 1
    pr = body["prs"][0]
    assert pr["id"] == 7
    assert pr["repo"] == "x"          # owner stripped
    assert pr["title"] == "seed PR"
    assert pr["bot"] is True           # octo[bot]
    assert body["run"]["calls"] == 1   # one 'new' entry
    assert body["repos"] == [{"name": "x", "open": 1}]


def test_unknown_api_route_404(client):
    res = client.get("/api/nope")
    assert res.status_code == 404
    assert res.json()["error"] == "not_found"


def test_static_path_200_or_503(client):
    # The checkout may or may not have web/dist; accept either the built index.html
    # (200) or the "not built" hint (503).
    res = client.get("/")
    assert res.status_code in (200, 503)
    if res.status_code == 503:
        assert res.json()["error"] == "web_not_built"
