/**
 * The product's earning plans — the single source of truth for pricing,
 * daily task quotas, per-task rewards, the flat per-referral bonus, and
 * per-plan withdrawal minimums and due dates.
 * Purchasing a plan is a one-time payment (no expiry) and unlocks the
 * task feed and withdrawals.
 */
export type PlanKey = 'beginner' | 'intermediate' | 'extreme';

/** How often a plan may request a payout. */
export type WithdrawalDue = 'monthly' | 'every 2 weeks';

export interface PlanDef {
  key: PlanKey;
  name: string;
  /** one-time price in kobo (₦1 = 100 kobo) */
  priceKobo: number;
  /** how many tasks the plan may claim per day (resets at midnight WAT) */
  dailyTaskLimit: number;
  /** what each approved task pays, regardless of the task's own listed reward */
  taskRewardKobo: number;
  /** flat bonus paid to the REFERRER (at their plan's rate) when someone they invited buys a plan */
  referralBonusKobo: number;
  /** minimum withdrawal for this plan, in kobo */
  minWithdrawalKobo: number;
  /** how often this plan may withdraw */
  withdrawalDue: WithdrawalDue;
}

export const PLANS: Record<PlanKey, PlanDef> = {
  beginner: {
    key: 'beginner',
    name: 'Beginner',
    priceKobo: 350_000,
    dailyTaskLimit: 2,
    taskRewardKobo: 20_000,
    referralBonusKobo: 10_000,
    minWithdrawalKobo: 1_000_000,
    withdrawalDue: 'monthly',
  },
  intermediate: {
    key: 'intermediate',
    name: 'Intermediate',
    priceKobo: 700_000,
    dailyTaskLimit: 2,
    taskRewardKobo: 50_000,
    referralBonusKobo: 10_000,
    minWithdrawalKobo: 1_500_000,
    withdrawalDue: 'monthly',
  },
  extreme: {
    key: 'extreme',
    name: 'Extreme',
    priceKobo: 1_450_000,
    dailyTaskLimit: 2,
    taskRewardKobo: 80_000,
    referralBonusKobo: 10_000,
    minWithdrawalKobo: 2_000_000,
    withdrawalDue: 'every 2 weeks',
  },
};

export const PLAN_KEYS = Object.keys(PLANS) as PlanKey[];
export const PLAN_LIST: PlanDef[] = PLAN_KEYS.map((k) => PLANS[k]);

/** Days between payouts for a plan's withdrawal cadence. */
export function withdrawalCadenceDays(due: WithdrawalDue): number {
  return due === 'every 2 weeks' ? 14 : 30;
}

/** Highest per-task payout any plan produces — advertiser budgets must cover it. */
export const MAX_PLAN_REWARD_KOBO = Math.max(...PLAN_LIST.map((p) => p.taskRewardKobo));

export function planDef(key: string | null | undefined): PlanDef | null {
  if (!key) return null;
  return (PLANS as Record<string, PlanDef>)[key] ?? null;
}

/** SQL fragment: start of "today" in Africa/Lagos (daily quota reset). */
export const LAGOS_DAY_START_SQL = `date_trunc('day', now() AT TIME ZONE 'Africa/Lagos') AT TIME ZONE 'Africa/Lagos'`;

/** Claim states that count toward the daily task quota. */
export const COUNTED_CLAIM_STATES = `('claimed','submitted','queued_review','approved')`;
