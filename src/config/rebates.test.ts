import { describe, expect, it } from 'vitest';
import { rebateEstimate, rebateOpen } from './rebates';

describe('rebates', () => {
  it('uses the smaller of panel and inverter size, up to the cap', () => {
    expect(rebateEstimate('residential', 3.3, 5)).toBe(1980);
    expect(rebateEstimate('residential', 6.05, 5)).toBe(3000);
    expect(rebateEstimate('residential', 14.85, 12)).toBe(3000);
    expect(rebateEstimate('residential', 6.05, 0)).toBe(0);
  });

  it('stays open through the last day in Malaysia, then hides', () => {
    expect(rebateOpen('residential', Date.parse('2027-03-31T23:00:00+08:00'))).toBe(true);
    expect(rebateOpen('residential', Date.parse('2027-04-01T00:00:00+08:00'))).toBe(false);
    expect(rebateOpen('commercial', Date.parse('2027-12-31T12:00:00+08:00'))).toBe(true);
    expect(rebateOpen('commercial', Date.parse('2028-01-01T00:00:00+08:00'))).toBe(false);
  });
});
