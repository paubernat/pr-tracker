'use strict';

/*
 * engine/ — the importable "engine" behind prtracker: the dumb file/state model
 * plus (in later phases) the gh + claude glue and the CodingAgent abstraction.
 *
 * Phase 0: re-exports the storage/config layer (engine/storage.js).
 * Phase 1: adds presenter.js (snapshot → web UI shape, used by GET /api/prs).
 */

module.exports = {
  ...require('./storage'),
  ...require('./presenter'),
};
