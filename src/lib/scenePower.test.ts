import { describe, expect, it } from 'vitest';
import { scenePower } from './scenePower';

const none = { kwp: 0, inverterKw: 0 };
const full = { kwp: 6, inverterKw: 5 };
const noBat = { usableKwh: 0, batteryHours: 0 };
const bat = { usableKwh: 9, batteryHours: 8 };

describe('scenePower', () => {
  it('uses the grid before anything is added, and goes dark in an outage', () => {
    expect(scenePower('day', none, noBat)).toBe('grid');
    expect(scenePower('night', none, noBat)).toBe('grid');
    expect(scenePower('outage', none, noBat)).toBe('off');
  });
  it('runs on solar by day and battery at night or in an outage', () => {
    expect(scenePower('day', full, bat)).toBe('solar');
    expect(scenePower('night', full, bat)).toBe('battery');
    expect(scenePower('outage', full, bat)).toBe('battery');
  });
  it('solar without a battery does not cover nights or outages', () => {
    expect(scenePower('night', full, noBat)).toBe('grid');
    expect(scenePower('outage', full, noBat)).toBe('off');
  });
  it('asks for an inverter when panels or batteries cannot be used', () => {
    expect(scenePower('day', { kwp: 6, inverterKw: 0 }, noBat)).toBe('needInverter');
    expect(scenePower('outage', { kwp: 0, inverterKw: 0 }, bat)).toBe('needInverter');
  });
});
