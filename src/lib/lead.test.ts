import { afterEach, expect, it, vi } from 'vitest';
import { CONTACT } from '../config/contact';
import { spamGuard, submitLead, validateLead } from './lead';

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

it('lets one booth tablet register many people, but not the same person twice', () => {
  const store: Record<string, string> = {};
  vi.stubGlobal('localStorage', { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; } });
  const lead = (mobile: string, state = 'Johor') => ({ name: 'Demo', mobile, state, tncAccepted: true, submittedAt: 'test' });
  for (let i = 0; i < 20; i++) expect(spamGuard(lead(`01234567${String(i).padStart(2, '0')}`))).toBeNull();
  expect(spamGuard(lead('+60 12-345 6700'))).toBe('duplicate');
  expect(spamGuard(lead('0123456700', 'Perak'))).toBeNull();
  expect(spamGuard(lead('0123456700', 'Kedah'))).toBeNull();
  expect(spamGuard(lead('0123456700', 'Melaka'))).toBe('rate');
  expect(JSON.stringify(store)).not.toContain('0123456700');
});

it('shows the same WhatsApp number it dials', () => {
  expect(CONTACT.whatsapp).toMatch(/^60\d{8,11}$/);
  expect(CONTACT.whatsappLabel.replace(/\D/g, '')).toBe(CONTACT.whatsapp);
});
