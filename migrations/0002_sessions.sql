-- A session's details are one JSON document in `data`, checked by worker/session.js.
-- status is draft or live. deleted_at is set instead of removing a row, so a delete can be undone.
CREATE TABLE sessions (
  id INTEGER PRIMARY KEY,
  slug TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'live')),
  data TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_by TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  deleted_at TEXT
);

-- Photos uploaded from the admin page. They are shrunk in the browser first, to well under D1's 2 MB a row.
CREATE TABLE photos (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  data BLOB NOT NULL,
  added_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
