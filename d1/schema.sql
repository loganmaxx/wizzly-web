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

CREATE INDEX IF NOT EXISTS idx_trials_ip_started ON trials(ip_hash, started_at);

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

CREATE TABLE IF NOT EXISTS deactivation_logs (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  license_key    TEXT NOT NULL,
  device_id      TEXT NOT NULL,
  deactivated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_deactivation_logs_key_time ON deactivation_logs(license_key, deactivated_at);

CREATE TABLE IF NOT EXISTS orders (
  order_id          TEXT PRIMARY KEY,
  provider          TEXT NOT NULL DEFAULT 'midtrans',
  email             TEXT NOT NULL,
  customer_name     TEXT,
  amount_idr        INTEGER NOT NULL,
  currency          TEXT NOT NULL DEFAULT 'IDR',
  status            TEXT NOT NULL DEFAULT 'pending', -- 'pending' | 'paid' | 'failed' | 'expired' | 'refunded'
  payment_type      TEXT,
  transaction_id    TEXT,
  fraud_status      TEXT,
  snap_token        TEXT,
  redirect_url      TEXT,
  license_key       TEXT,
  access_token_hash TEXT NOT NULL,
  email_sent_at     INTEGER,
  email_error       TEXT,
  ip_hash           TEXT,
  created_at        INTEGER NOT NULL,
  updated_at        INTEGER NOT NULL,
  paid_at           INTEGER,
  FOREIGN KEY (license_key) REFERENCES licenses(license_key) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_ip_created ON orders(ip_hash, created_at);

CREATE TABLE IF NOT EXISTS pro_pricing (
  id                       TEXT PRIMARY KEY DEFAULT 'default',
  base_price_idr           INTEGER NOT NULL DEFAULT 49000,
  promo_enabled            INTEGER NOT NULL DEFAULT 1, -- 0 | 1
  discount_type            TEXT NOT NULL DEFAULT 'fixed_price', -- 'fixed_price' | 'percent'
  promo_price_idr          INTEGER DEFAULT 39000,
  discount_percent         INTEGER DEFAULT 20,
  promo_label              TEXT DEFAULT 'Launch Promo',
  promo_starts_at          INTEGER,
  promo_ends_at            INTEGER,
  kofi_url                 TEXT DEFAULT 'https://ko-fi.com/s/06637f73c1',
  kofi_item_code           TEXT DEFAULT '06637f73c1',
  kofi_base_price_usd      REAL DEFAULT 3.99,
  kofi_promo_enabled       INTEGER NOT NULL DEFAULT 0, -- 0 | 1
  kofi_promo_url           TEXT,
  kofi_promo_price_usd     REAL,
  kofi_promo_label         TEXT,
  kofi_promo_starts_at     INTEGER,
  kofi_promo_ends_at       INTEGER,
  kofi_previous_item_codes TEXT,
  stats_reset_at           INTEGER,
  updated_at               INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO pro_pricing (
  id, base_price_idr, promo_enabled, discount_type, promo_price_idr, discount_percent, promo_label, updated_at
) VALUES (
  'default', 49000, 1, 'fixed_price', 39000, 20, 'Launch Promo', strftime('%s', 'now')
);
