ALTER TABLE applications ADD COLUMN notified_at INTEGER;
ALTER TABLE applications ADD COLUMN notify_lease_until INTEGER NOT NULL DEFAULT 0;

-- Delivery state was not recorded before this migration.
UPDATE applications SET notified_at = ts;
