-- Track self-deactivations per license key to prevent rapid offline token harvesting.
-- Admin device resets via /api/admin/licenses are exempt.

CREATE TABLE IF NOT EXISTS deactivation_logs (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  license_key    TEXT NOT NULL,
  device_id      TEXT NOT NULL,
  deactivated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_deactivation_logs_key_time
  ON deactivation_logs(license_key, deactivated_at);
