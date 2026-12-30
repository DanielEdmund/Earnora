-- ============================================================================
-- 002: Earning PLANS replace the old flat activation fee.
--   beginner      ₦3,500  → 2 tasks/day   ₦200 per task   ₦100 per referral   min ₦10,000 monthly
--   intermediate  ₦7,000  → 2 tasks/day   ₦500 per task   ₦100 per referral   min ₦15,000 monthly
--   extreme      ₦14,500  → 2 tasks/day   ₦800 per task   ₦100 per referral   min ₦20,000 every 2 weeks
-- Plans are one-time (no expiry) and gate BOTH task access and withdrawals.
-- The flat referral bonus is paid when a referred user buys a plan, at the
-- REFERRER's plan rate (referrer without a plan earns nothing).
-- ============================================================================

ALTER TABLE users ADD COLUMN IF NOT EXISTS plan TEXT;               -- beginner | intermediate | extreme | NULL
ALTER TABLE users ADD COLUMN IF NOT EXISTS plan_purchased_at TIMESTAMPTZ;

ALTER TABLE payments ADD COLUMN IF NOT EXISTS plan_key TEXT;        -- which plan a 'plan' payment buys

-- Advertiser budgets must cover the highest plan payout (₦800) per approval.
UPDATE tasks SET budget_kobo = quota * 40000
 WHERE advertiser_id IS NULL AND budget_kobo < quota * 40000;
