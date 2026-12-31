-- Indexes supporting IP-based rate-limit checks in /api/trial/start and /api/checkout.

CREATE INDEX IF NOT EXISTS idx_trials_ip_started
  ON trials(ip_hash, started_at);

CREATE INDEX IF NOT EXISTS idx_orders_ip_created
  ON orders(ip_hash, created_at);
