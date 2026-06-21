"""Tests for prtracker.storage — config + snapshot I/O. Port of test/engine.test.js.
Hermetic via PRTRACKER_HOME → a pytest tmp_path. The path helpers read the env on
every call, so a monkeypatched env var takes effect with no module reloading."""

import json

import pytest

from prtracker import storage


@pytest.fixture(autouse=True)
def home(tmp_path, monkeypatch):
    monkeypatch.setenv("PRTRACKER_HOME", str(tmp_path))
    return tmp_path


def test_honors_prtracker_home(home):
    assert storage.base_dir() == home
    assert storage.config_path() == home / "config.json"


def test_load_config_defaults_when_missing():
    cfg = storage.load_config()
    assert cfg["owner"] == storage.DEFAULT_OWNER
    assert cfg["repos"] == []


def test_save_then_load_round_trips():
    storage.save_config({"owner": "acme", "repos": ["a", "b"]})
    cfg = storage.load_config()
    assert cfg["owner"] == "acme"
    assert cfg["repos"] == ["a", "b"]


def test_save_coerces_missing_repos_to_empty():
    storage.save_config({"owner": "acme"})
    assert storage.load_config()["repos"] == []


def test_no_snapshots():
    assert storage.list_snapshots() == []
    assert storage.latest_snapshot_path() is None
    assert storage.load_latest_snapshot() == []


def test_write_then_load_latest_returns_entries():
    entries = [{"repository": "acme/x", "pr_number": 1, "title": "hi"}]
    out = storage.write_snapshot(entries)
    assert storage.SNAPSHOT_RE.match(out["name"])
    assert out["name"] in storage.list_snapshots()
    assert storage.load_latest_snapshot() == entries


def test_load_latest_always_array_when_malformed(home):
    bad = home / "2099-01-01T00-00-00-000Z.json"
    bad.write_text(json.dumps({"not": "an array"}))
    assert isinstance(storage.load_latest_snapshot(), list)
    assert storage.load_latest_snapshot() == []


def test_snapshot_filename_matches_re():
    assert storage.SNAPSHOT_RE.match(storage.snapshot_filename())
