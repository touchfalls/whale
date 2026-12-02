ALTER TABLE applications ADD COLUMN resolved_at INTEGER;

-- Older decisions have no timestamp. Start their retention window at migration time.
UPDATE applications SET resolved_at = unixepoch() WHERE status IN ('accepted', 'rejected');
