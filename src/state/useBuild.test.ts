import { describe, expect, it } from 'vitest';
import { IMPACT } from '../config/components';
import { recommend } from '../lib/impact';
import { reducer, type State } from './useBuild';

const start: State = { caseType: null, buildCase: null, qty: {}, bill: 300, quotes: [], auto: true };
const home = [
  { type: 'setCase', caseType: 'residential' } as const,
  { type: 'inc', id: 'res-panel-550' } as const,
  { type: 'setBill', bill: 500 } as const,
].reduce(reducer, start);

describe('setCase', () => {
  it('keeps the build when the customer goes back and picks the same case', () => {
    const back = reducer(home, { type: 'setCase', caseType: null });
    const again = reducer(back, { type: 'setCase', caseType: 'residential' });
    expect(again.qty).toEqual(home.qty);
    expect(again.auto).toBe(false);
    expect(again.bill).toBe(500);
  });

  it('starts fresh with the default bill for a different case', () => {
    const back = reducer(home, { type: 'setCase', caseType: null });
    const factory = reducer(back, { type: 'setCase', caseType: 'commercial' });
    expect(factory.qty).toEqual(recommend('commercial', IMPACT.commercial.defaultBill));
    expect(factory.bill).toBe(IMPACT.commercial.defaultBill);
  });
});

describe('matching the bill', () => {
  const open = reducer(start, { type: 'setCase', caseType: 'residential' });

  it('shows a matched system straight away and follows the bill', () => {
    expect(Object.keys(open.qty).length).toBeGreaterThan(0);
    expect(reducer(open, { type: 'setBill', bill: 900 }).qty).toEqual(recommend('residential', 900));
  });

  it('leaves hand-picked parts alone until asked to match again', () => {
    const own = reducer(open, { type: 'inc', id: 'res-panel-620' });
    const later = reducer(own, { type: 'setBill', bill: 900 });
    expect(later.qty).toEqual(own.qty);
    expect(reducer(later, { type: 'match' })).toMatchObject({ qty: recommend('residential', 900), auto: true });
  });

  it('stays empty after starting over', () => {
    const cleared = reducer(open, { type: 'startOver' });
    expect(reducer(cleared, { type: 'setBill', bill: 900 }).qty).toEqual({});
  });
});

describe('undo', () => {
  it('restore brings back the build and saved quotes after starting over', () => {
    const before: State = {
      caseType: 'residential',
      buildCase: 'residential',
      qty: { 'any-panel': 4 },
      bill: 450,
      quotes: [{ id: 1, caseType: 'residential', qty: { 'any-panel': 4 }, bill: 450 }],
      auto: false,
    };
    const cleared = reducer(before, { type: 'startOver' });
    expect(cleared.qty).toEqual({});
    expect(cleared.quotes).toEqual([]);
    expect(reducer(cleared, { type: 'restore', qty: before.qty, quotes: before.quotes })).toEqual(before);
  });
});
