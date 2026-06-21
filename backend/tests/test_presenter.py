"""Tests for prtracker.presenter — the pure snapshot → web-UI-shape mappers.
Port of test/presenter.test.js. No I/O, so these are fast and hermetic."""

from prtracker.presenter import (
    checks_from_rollup,
    is_bot,
    relative_age,
    short_repo,
    state_of,
    to_client_payload,
    to_client_pr,
)


def test_is_bot_detects_suffix():
    assert is_bot("renovate[bot]") is True
    assert is_bot("github-actions[bot]") is True
    assert is_bot("Pau Soler") is False
    assert is_bot("") is False
    assert is_bot(None) is False


def test_short_repo_strips_owner():
    assert short_repo("lookiero/buying-recommendation") == "buying-recommendation"
    assert short_repo("buying-recommendation") == "buying-recommendation"
    assert short_repo("") == ""


def test_relative_age_compact_day_strings():
    now = "2026-06-19T00:00:00Z"
    assert relative_age("2026-06-19T00:00:00Z", now) == "today"
    assert relative_age("2026-06-18T00:00:00Z", now) == "1d"
    assert relative_age("2026-05-24T00:00:00Z", now) == "26d"
    assert relative_age("not-a-date", now) == ""


def test_checks_from_rollup():
    rollup = [
        {"status": "COMPLETED", "conclusion": "SUCCESS"},   # passed
        {"status": "COMPLETED", "conclusion": "NEUTRAL"},    # passed (benign)
        {"status": "COMPLETED", "conclusion": "FAILURE"},    # failed
        {"status": "IN_PROGRESS"},                            # pending
        {"state": "PENDING"},                                 # pending (status context)
        {"state": "SUCCESS"},                                 # passed (status context)
    ]
    assert checks_from_rollup(rollup) == {"passed": 3, "failed": 1, "pending": 2}
    assert checks_from_rollup(None) == {"passed": 0, "failed": 0, "pending": 0}


def test_state_of_fallbacks():
    assert state_of({"is_draft": True}) == "draft"
    assert state_of({"is_draft": False}) == "open"
    assert state_of({"state": "merged"}) == "merged"


def test_to_client_pr_maps_entry():
    entry = {
        "repository": "lookiero/buying-recommendation", "pr_number": 59,
        "title": "Update google-auth", "author": "renovate[bot]",
        "branch": "renovate/x", "base": "main", "url": "https://gh/59",
        "created_at": "2026-05-24T00:00:00Z", "is_draft": False,
        "additions": 38, "deletions": 41, "changed_files": 2,
        "checks": {"passed": 4, "failed": 0, "pending": 1},
        "what_it_does": "Bumps google-auth.", "suggestions": "Check the Python floor.",
        "head_oid": "abc123", "status": "updated",
    }
    pr = to_client_pr(entry, "2026-06-19T00:00:00Z")
    assert pr["id"] == 59
    assert pr["repo"] == "buying-recommendation"
    assert pr["state"] == "open"
    assert pr["bot"] is True
    assert pr["age"] == "26d"
    assert pr["adds"] == 38
    assert pr["dels"] == 41
    assert pr["files"] == 2
    assert pr["summary"] == "Bumps google-auth."
    assert pr["checks"] == {"passed": 4, "failed": 0, "pending": 1}
    assert pr["risks"] == []   # Phase 2 fills this


def test_to_client_pr_defaults_missing_fields():
    pr = to_client_pr({"pr_number": 1}, "2026-06-19T00:00:00Z")
    assert pr["adds"] == 0
    assert pr["base"] == "main"
    assert pr["checks"] == {"passed": 0, "failed": 0, "pending": 0}


def test_to_client_payload_builds_shape():
    entries = [
        {"repository": "lookiero/a", "pr_number": 1, "status": "new"},
        {"repository": "lookiero/a", "pr_number": 2, "status": "unchanged"},
        {"repository": "lookiero/b", "pr_number": 3, "status": "updated"},
    ]
    payload = to_client_payload(
        entries, "2026-06-19T00:00:00Z", {"org": "lookiero", "runAt": "2026-06-19T09:00:00Z"}
    )
    assert payload["org"] == "lookiero"
    assert payload["run"]["calls"] == 2          # new + updated, not unchanged
    assert payload["run"]["at"] == "2026-06-19T09:00:00Z"
    assert len(payload["prs"]) == 3
    assert payload["repos"] == [{"name": "a", "open": 2}, {"name": "b", "open": 1}]


def test_to_client_payload_tolerates_non_list():
    payload = to_client_payload(None, "2026-06-19T00:00:00Z", {})
    assert payload["prs"] == []
    assert payload["repos"] == []
