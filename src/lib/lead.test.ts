import { afterEach, expect, it, vi } from 'vitest';
import { submitLead, validateLead } from './lead';

vi.mock('./lead', async (importOriginal) => {
  const lead = await importOriginal<typeof import('./lead')>();
  lead.LEAD_CONFIG.sheetWebhookUrl = '';
  return lead;
});

afterEach(() => vi.unstubAllGlobals());

it('checks the contact fields and consent in form order', () => {
  expect(validateLead('', '', '', false)).toBe('name');
  expect(validateLead('Demo', '123', '', false)).toBe('mobile');
  expect(validateLead('Demo', '012-3456789', '', false)).toBe('state');
  expect(validateLead('Demo', '+60 12 3456789', 'Johor', false)).toBe('tnc');
  expect(validateLead('Demo', '+60 12 3456789', 'Johor', true)).toBeNull();
});

it('keeps personal details out of preview storage and network requests', async () => {
  const setItem = vi.fn();
  const fetch = vi.fn();
  vi.stubGlobal('localStorage', { setItem });
  vi.stubGlobal('fetch', fetch);
  const lead = { name: 'Demo', mobile: '0123456789', state: 'Johor', tncAccepted: true, submittedAt: 'test' };
  expect(await submitLead(lead, 'bot')).toBe('dropped');
  expect(await submitLead(lead)).toBe('preview');
  expect(setItem).toHaveBeenCalledTimes(1);
  expect(setItem).toHaveBeenCalledWith('mysynergy-lead', 'preview');
  expect(fetch).not.toHaveBeenCalled();
});
