'use client';

/** Shared plan catalog — must match src/plans/plans.ts on the API. */

export interface PlanDef {
  key: 'beginner' | 'intermediate' | 'extreme';
  name: string;
  /** one-time price in kobo */
  priceKobo: number;
  /** tasks the plan may claim per day (resets midnight WAT) */
  dailyTaskLimit: number;
  /** what each approved task pays */
  taskRewardKobo: number;
  /** flat bonus the referrer earns at THEIR plan's rate */
  referralBonusKobo: number;
  /** minimum withdrawal for this plan, in kobo */
  minWithdrawalKobo: number;
  /** how often this plan may withdraw */
  withdrawalDue: 'monthly' | 'every 2 weeks';
}

export const PLANS: PlanDef[] = [
  {
    key: 'beginner',
    name: 'Beginner',
    priceKobo: 350_000,
    dailyTaskLimit: 2,
    taskRewardKobo: 20_000,
    referralBonusKobo: 10_000,
    minWithdrawalKobo: 1_000_000,
    withdrawalDue: 'monthly',
  },
  {
    key: 'intermediate',
    name: 'Intermediate',
    priceKobo: 700_000,
    dailyTaskLimit: 2,
    taskRewardKobo: 50_000,
    referralBonusKobo: 10_000,
    minWithdrawalKobo: 1_500_000,
    withdrawalDue: 'monthly',
  },
  {
    key: 'extreme',
    name: 'Extreme',
    priceKobo: 1_450_000,
    dailyTaskLimit: 2,
    taskRewardKobo: 80_000,
    referralBonusKobo: 10_000,
    minWithdrawalKobo: 2_000_000,
    withdrawalDue: 'every 2 weeks',
  },
];

export function planDef(key: string | null | undefined): PlanDef | null {
  if (!key) return null;
  return PLANS.find((p) => p.key === key) ?? null;
}
