import type { CaseType } from './components';

/**
 * 政府補助。到期後畫面會自動隱藏；條件改了就改這裡和 dict.ts 的 rebate 文案。
 * Government rebates. Each one hides itself after its last application day.
 * 資料日期 2026-12-24（PETRA 2026-12-16 公布）。上線前請對照 SEDA 或 TNB 公告。
 */
export const REBATES: Record<CaseType, { perKwac: number; max: number; lastDay: string }> = {
  /** SuRIA Home：向 SEDA 提交 Solar ATAP 申請的最後一天 / last day to apply to SEDA */
  residential: { perKwac: 600, max: 3000, lastDay: '2027-03-31' },
  /** SuRIA Bakti：宗教場所和福利機構，一般工廠不能申請 / worship and welfare bodies only */
  commercial: { perKwac: 1000, max: 10000, lastDay: '2027-12-31' },
};

/** 以馬來西亞時間計，最後一天當天仍顯示 / still open on the last day, Malaysian time */
export function rebateOpen(caseType: CaseType, now = Date.now()) {
  return now < Date.parse(`${REBATES[caseType].lastDay}T23:59:59.999+08:00`);
}

/** 用板子和逆變器較小的容量估，不高估 / the smaller of panel and inverter size, so it never overstates */
export function rebateEstimate(caseType: CaseType, kwp: number, inverterKw: number) {
  const { perKwac, max } = REBATES[caseType];
  return Math.min(max, Math.round(Math.min(kwp, inverterKw) * perKwac));
}
