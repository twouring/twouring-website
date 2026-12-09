/** 遊遊愛馬仕方案（含稅月費）。須與 hermes.twouring.com portal/billing.py 的 PLANS 一致。 */
export const HERMES_PLANS = [
  { id: 'starter', name: '起步版', seats: 3, price: 6000 },
  { id: 'team', name: '團隊版', seats: 10, price: 12000 },
  { id: 'enterprise', name: '企業版', seats: 20, price: 20000 },
] as const;

export const HERMES_TERMS = [
  { months: 1, label: '1 個月' },
  { months: 6, label: '6 個月' },
  { months: 12, label: '12 個月' },
] as const;

export const HERMES_TRIAL_DAYS = 14;
