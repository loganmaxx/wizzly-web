-- Migration 002: Midtrans Checkout Orders & Dynamic Pricing tables for Wizzly Pro
-- Apply to existing wizzly-pro-db via Cloudflare D1 Console or:
--   npx wrangler d1 execute wizzly-pro-db --remote --file=./d1/migrations/002_checkout_orders.sql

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

CREATE TABLE IF NOT EXISTS pro_pricing (
  id               TEXT PRIMARY KEY DEFAULT 'default',
  base_price_idr   INTEGER NOT NULL DEFAULT 49000,
  promo_enabled    INTEGER NOT NULL DEFAULT 1, -- 0 | 1
  discount_type    TEXT NOT NULL DEFAULT 'fixed_price', -- 'fixed_price' | 'percent'
  promo_price_idr  INTEGER DEFAULT 39000,
  discount_percent INTEGER DEFAULT 20,
  promo_label      TEXT DEFAULT 'Launch Promo',
  promo_starts_at  INTEGER,
  promo_ends_at    INTEGER,
  updated_at       INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO pro_pricing (
  id, base_price_idr, promo_enabled, discount_type, promo_price_idr, discount_percent, promo_label, updated_at
) VALUES (
  'default', 49000, 1, 'fixed_price', 39000, 20, 'Launch Promo', strftime('%s', 'now')
);
