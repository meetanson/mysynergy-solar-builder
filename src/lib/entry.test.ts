import { expect, it } from 'vitest';
import { parseEntry } from './entry';

it('reads language, site type and bill from the main website', () => {
  expect(parseEntry('?lang=ms&case=residential&bill=450')).toEqual({ lang: 'ms', caseType: 'residential', bill: 450 });
  expect(parseEntry('')).toEqual({ lang: null, caseType: null, bill: null });
});

it('ignores anything it does not know', () => {
  expect(parseEntry('?lang=fr&case=castle&bill=450')).toEqual({ lang: null, caseType: null, bill: null });
  for (const bill of ['-5', 'abc', '4.5', '1e9', '9999999999']) expect(parseEntry(`?case=residential&bill=${bill}`).bill, bill).toBeNull();
});

it('caps a huge bill and drops one that is too small for the site type', () => {
  expect(parseEntry('?case=residential&bill=99999').bill).toBe(1500);
  expect(parseEntry('?case=commercial&bill=1200').bill).toBeNull();
});
