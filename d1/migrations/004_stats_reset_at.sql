-- Migration 004: Soft Reset Timestamp for Admin Revenue (Omzet) Stats
-- Run on Cloudflare D1 via:
--   npx wrangler d1 execute wizzly-pro-db --remote --file=./d1/migrations/004_stats_reset_at.sql
--
-- Note: POST /api/admin/pricing also ensures this column exists automatically when resetting stats.

ALTER TABLE pro_pricing ADD COLUMN stats_reset_at INTEGER;
