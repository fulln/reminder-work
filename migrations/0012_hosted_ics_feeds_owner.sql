ALTER TABLE hosted_ics_feeds ADD COLUMN owner_user_id TEXT;

CREATE INDEX IF NOT EXISTS hosted_ics_feeds_owner_idx
  ON hosted_ics_feeds (owner_user_id);
