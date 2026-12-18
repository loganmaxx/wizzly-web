-- Migration 003: Dynamic Ko-fi Shop URL, Item Code, Price & Scheduled Discount Link
-- Run on Cloudflare D1 via:
--   npx wrangler d1 execute wizzly-pro-db --remote --file=./d1/migrations/003_kofi_pricing_config.sql
--
-- Note: POST /api/admin/pricing also ensures these columns exist automatically if needed.

ALTER TABLE pro_pricing ADD COLUMN kofi_url TEXT DEFAULT 'https://ko-fi.com/s/06637f73c1';
ALTER TABLE pro_pricing ADD COLUMN kofi_item_code TEXT DEFAULT '06637f73c1';
ALTER TABLE pro_pricing ADD COLUMN kofi_base_price_usd REAL DEFAULT 3.99;
ALTER TABLE pro_pricing ADD COLUMN kofi_promo_enabled INTEGER NOT NULL DEFAULT 0;
ALTER TABLE pro_pricing ADD COLUMN kofi_promo_url TEXT;
ALTER TABLE pro_pricing ADD COLUMN kofi_promo_price_usd REAL;
ALTER TABLE pro_pricing ADD COLUMN kofi_promo_label TEXT;
ALTER TABLE pro_pricing ADD COLUMN kofi_promo_starts_at INTEGER;
ALTER TABLE pro_pricing ADD COLUMN kofi_promo_ends_at INTEGER;
ALTER TABLE pro_pricing ADD COLUMN kofi_previous_item_codes TEXT;
