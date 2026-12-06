-- Wizzly Pro License & 7-Day Trial Schema (Cloudflare D1 / SQLite)
-- Run once via:
--   npx wrangler d1 execute wizzly-pro-db --remote --file=./d1/schema.sql

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS trials (
  device_id   TEXT PRIMARY KEY,
  started_at  INTEGER NOT NULL,
  expires_at  INTEGER NOT NULL,
  ip_hash     TEXT
);

CREATE TABLE IF NOT EXISTS licenses (
  license_key TEXT PRIMARY KEY,
  status      TEXT NOT NULL DEFAULT 'active', -- 'active' | 'revoked'
  max_devices INTEGER NOT NULL DEFAULT 2,
  email       TEXT,
  order_id    TEXT,
  note        TEXT,
  created_at  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS activations (
  license_key  TEXT NOT NULL,
  device_id    TEXT NOT NULL,
  device_name  TEXT,
  activated_at INTEGER NOT NULL,
  last_seen_at INTEGER NOT NULL,
  PRIMARY KEY (license_key, device_id),
  FOREIGN KEY (license_key) REFERENCES licenses(license_key) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_activations_device ON activations(device_id);
CREATE INDEX IF NOT EXISTS idx_licenses_order ON licenses(order_id);
CREATE INDEX IF NOT EXISTS idx_licenses_email ON licenses(email);
