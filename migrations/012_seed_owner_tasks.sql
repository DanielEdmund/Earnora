-- Restore the owner-published social task catalog on fresh deployments.
-- Existing tasks are left unchanged; matching links are the stable identifier.
INSERT INTO tasks (
  title, description, category, reward_kobo, budget_kobo, quota,
  requires_admin, validation_rules, link, plan_key
)
SELECT seed.title, seed.description, seed.category, seed.reward_kobo, seed.budget_kobo, seed.quota,
       seed.requires_admin, seed.validation_rules::jsonb, seed.link, NULL
  FROM (VALUES
    (
      'Join the WhatsApp group',
      'Open the WhatsApp group link, join the group, then upload a screenshot showing you are a member.',
      'social_follow', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://chat.whatsapp.com/DKMpcLLAxIg7hJDKMvVO3F?s=cl&p=a&iam=2'
    ),
    (
      'Follow TikTok Page 1',
      'Open the TikTok link, follow the account, then upload a screenshot showing the account is followed.',
      'social_follow', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://vm.tiktok.com/ZS958B92UQt9Y-G2Z68/'
    ),
    (
      'Follow TikTok Page 2',
      'Open the TikTok link, follow the account, then upload a screenshot showing the account is followed.',
      'social_follow', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://vm.tiktok.com/ZS958Bo4BCSce-aa3ss/'
    ),
    (
      'Follow TikTok Page 3',
      'Open the TikTok link, follow the account, then upload a screenshot showing the account is followed.',
      'social_follow', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://vm.tiktok.com/ZS958S1fpqNQ3-s1gDa/'
    ),
    (
      'Join the Telegram group',
      'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
      'telegram_join', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://t.me/Joesticksupdate'
    ),
    (
      'Join the Telegram group',
      'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
      'telegram_join', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://t.me/TAPTAPGROUPCHAT'
    ),
    (
      'Join the Telegram group',
      'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
      'telegram_join', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://t.me/MILLIONDOLLARMINDS001'
    ),
    (
      'Join the Telegram group',
      'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
      'telegram_join', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://t.me/Arewafreelegitupdate'
    ),
    (
      'Join the Telegram group',
      'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
      'telegram_join', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://t.me/EliteEarners01'
    ),
    (
      'Join the Telegram group',
      'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
      'telegram_join', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://t.me/pandalooker20'
    ),
    (
      'Join the Telegram group',
      'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
      'telegram_join', 80000, 8000000, 100, true, '{"proof":"screenshot"}',
      'https://t.me/freeupdatearmy'
    )
  ) AS seed(title, description, category, reward_kobo, budget_kobo, quota, requires_admin, validation_rules, link)
 WHERE NOT EXISTS (
   SELECT 1 FROM tasks existing WHERE existing.link = seed.link
 );
