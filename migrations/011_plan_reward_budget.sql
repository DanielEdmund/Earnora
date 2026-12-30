-- Raise only system/demo task budgets to cover the updated top plan reward.
-- Advertiser-funded budgets remain unchanged.
UPDATE tasks
   SET budget_kobo = quota * 80000
 WHERE advertiser_id IS NULL
   AND budget_kobo < quota * 80000;
