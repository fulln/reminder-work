CREATE TABLE IF NOT EXISTS hosted_ics_feeds (
  id TEXT PRIMARY KEY,
  feed_name TEXT NOT NULL,
  ics_content TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS hosted_ics_feeds_created_at_idx
  ON hosted_ics_feeds (created_at);
