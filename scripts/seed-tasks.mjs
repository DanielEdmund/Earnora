/**
 * Seed the owner-published social tasks (WhatsApp, TikTok and Telegram).
 *
 * Plan scoping: every task is universal (plan_key = NULL), so every plan sees
 * them. The number a user may complete per day comes from their plan, enforced
 * by the API in src/plans/plans.ts:
 *   Beginner 2/day | Intermediate 2/day | Extreme 2/day
 * (Task `quota` below is the global number of users who can claim each task,
 * not the per-user daily limit.)
 *
 * Usage:
 *   node scripts/seed-tasks.mjs
 *   DATABASE_URL=postgres://... node scripts/seed-tasks.mjs
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

// Must cover the highest plan payout (₦400 = 40_000 kobo) × quota, because an
// approved task pays the claimer's plan rate, not the listed reward.
const MAX_PLAN_REWARD_KOBO = 40_000;
const QUOTA = 100;
const BUDGET_KOBO = MAX_PLAN_REWARD_KOBO * QUOTA; // ₦40,000
const RULES = JSON.stringify({ proof: 'screenshot' });
const REQUIRES_ADMIN = true; // membership/follow must be checked by the owner

const TASKS = [
  {
    title: 'Join the WhatsApp group',
    description: 'Open the WhatsApp group link, join the group, then upload a screenshot showing you are a member.',
    category: 'social_follow',
    link: 'https://chat.whatsapp.com/DKMpcLLAxIg7hJDKMvVO3F?s=cl&p=a&iam=2',
  },
  {
    title: 'Follow TikTok Page 1',
    description: 'Open the TikTok link, follow the account, then upload a screenshot showing the account is followed.',
    category: 'social_follow',
    link: 'https://vm.tiktok.com/ZS958B92UQt9Y-G2Z68/',
  },
  {
    title: 'Follow TikTok Page 2',
    description: 'Open the TikTok link, follow the account, then upload a screenshot showing the account is followed.',
    category: 'social_follow',
    link: 'https://vm.tiktok.com/ZS958Bo4BCSce-aa3ss/',
  },
  {
    title: 'Follow TikTok Page 3',
    description: 'Open the TikTok link, follow the account, then upload a screenshot showing the account is followed.',
    category: 'social_follow',
    link: 'https://vm.tiktok.com/ZS958S1fpqNQ3-s1gDa/',
  },
  {
    title: 'Join the Telegram group',
    description: 'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
    category: 'telegram_join',
    link: 'https://t.me/Joesticksupdate',
  },
  {
    title: 'Join the Telegram group',
    description: 'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
    category: 'telegram_join',
    link: 'https://t.me/TAPTAPGROUPCHAT',
  },
  {
    title: 'Join the Telegram group',
    description: 'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
    category: 'telegram_join',
    link: 'https://t.me/MILLIONDOLLARMINDS001',
  },
  {
    title: 'Join the Telegram group',
    description: 'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
    category: 'telegram_join',
    link: 'https://t.me/Arewafreelegitupdate',
  },
  {
    title: 'Join the Telegram group',
    description: 'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
    category: 'telegram_join',
    link: 'https://t.me/EliteEarners01',
  },
  {
    title: 'Join the Telegram group',
    description: 'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
    category: 'telegram_join',
    link: 'https://t.me/pandalooker20',
  },
  {
    title: 'Join the Telegram group',
    description: 'Open the Telegram group link, join the group, then upload a screenshot showing you are a member.',
    category: 'telegram_join',
    link: 'https://t.me/freeupdatearmy',
  },
];

const url = process.env.DATABASE_URL;
let db;
let close;

if (url) {
  const { Client } = await import('pg');
  const client = new Client({ connectionString: url });
  await client.connect();
  db = client;
  close = () => client.end();
  console.log(`remote database: ${url.replace(/:[^:@/]+@/, ':***@').slice(0, 60)}...`);
} else {
  const { PGlite } = await import('@electric-sql/pglite');
  db = new PGlite(path.join(root, '.pglite'));
  close = () => db.close();
  console.log('local PGlite database (.pglite)');
}

try {
  for (const task of TASKS) {
    // Match on the destination link, not the display title — group names are
    // not shown, and several Telegram tasks can share the title "Join the
    // Telegram group" while still pointing at different groups.
    const existing = await db.query(
      `SELECT id FROM tasks WHERE link = $1 ORDER BY created_at DESC LIMIT 1`,
      [task.link],
    );

    if (existing.rows.length > 0) {
      await db.query(
        `UPDATE tasks
            SET title = $2, link = $3, description = $4, category = $5,
                reward_kobo = $6, budget_kobo = $7, quota = $8,
                validation_rules = $9::jsonb, requires_admin = $10, plan_key = NULL,
                status = 'open'
          WHERE id = $1`,
        [
          existing.rows[0].id,
          task.title,
          task.link,
          task.description,
          task.category,
          MAX_PLAN_REWARD_KOBO,
          BUDGET_KOBO,
          QUOTA,
          RULES,
          REQUIRES_ADMIN,
        ],
      );
      console.log(`updated:  ${task.title}`);
    } else {
      await db.query(
        `INSERT INTO tasks (advertiser_id, title, description, category, reward_kobo, budget_kobo, quota,
                            requires_admin, validation_rules, link, plan_key)
         VALUES (NULL, $1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, NULL)`,
        [
          task.title,
          task.description,
          task.category,
          MAX_PLAN_REWARD_KOBO,
          BUDGET_KOBO,
          QUOTA,
          REQUIRES_ADMIN,
          RULES,
          task.link,
        ],
      );
      console.log(`created:  ${task.title}`);
    }
  }

  const total = await db.query(`SELECT count(*)::int AS n FROM tasks`);
  console.log(`done — ${total.rows[0].n} task(s) in the catalog`);
  console.log('Plan daily limits (enforced by the API): Beginner 2, Intermediate 2, Extreme 2.');
} finally {
  await close();
}
