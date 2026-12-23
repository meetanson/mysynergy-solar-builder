import { describe, expect, it } from 'vitest';
import { IMPACT } from '../config/components';
import { reducer, type State } from './useBuild';

const start: State = { caseType: null, buildCase: null, qty: {}, bill: 300, quotes: [] };
const home = [
  { type: 'setCase', caseType: 'residential' } as const,
  { type: 'inc', id: 'res-panel-550' } as const,
  { type: 'setBill', bill: 500 } as const,
].reduce(reducer, start);

describe('setCase', () => {
  it('keeps the build when the customer goes back and picks the same case', () => {
    const back = reducer(home, { type: 'setCase', caseType: null });
    const again = reducer(back, { type: 'setCase', caseType: 'residential' });
    expect(again.qty).toEqual({ 'res-panel-550': 1 });
    expect(again.bill).toBe(500);
  });

  it('starts fresh with the default bill for a different case', () => {
    const back = reducer(home, { type: 'setCase', caseType: null });
    const factory = reducer(back, { type: 'setCase', caseType: 'commercial' });
    expect(factory.qty).toEqual({});
    expect(factory.bill).toBe(IMPACT.commercial.defaultBill);
  });
});
