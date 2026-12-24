import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CONTACT } from '../config/contact';
import { LEAD_CONFIG, flushLeads, spamGuard, submitLead, validateLead } from './lead';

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

it('keeps personal details out of preview storage and network requests', () => {
  const setItem = vi.fn();
  const fetch = vi.fn();
  vi.stubGlobal('localStorage', { setItem });
  vi.stubGlobal('fetch', fetch);
  const lead = { id: 'x', lang: 'zh', name: 'Demo', mobile: '0123456789', state: 'Johor', tncAccepted: true, submittedAt: 'test' };
  expect(submitLead(lead, 'bot')).toBe('dropped');
  expect(submitLead(lead)).toBe('preview');
  expect(setItem).toHaveBeenCalledTimes(1);
  expect(setItem).toHaveBeenCalledWith('mysynergy-lead', 'preview');
  expect(fetch).not.toHaveBeenCalled();
});

it('lets one booth tablet register many people, but not the same person twice', () => {
  const store: Record<string, string> = {};
  vi.stubGlobal('localStorage', { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; } });
  const lead = (mobile: string, state = 'Johor') => ({ id: 'x', lang: 'zh', name: 'Demo', mobile, state, tncAccepted: true, submittedAt: 'test' });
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

it('takes Malaysian and Singapore mobiles, and nothing else', () => {
  for (const ok of ['012-3456789', '011-5336 3999', '+60123456789', '60123456789', '+65 9123 4567', '6581234567', '9123 4567']) expect(validateLead('Demo', ok, 'Singapore', true), ok).toBeNull();
  for (const bad of ['12345', '03-12345678', '+65 6123 4567', '+65 9123 456', '+86 13800138000', '91234567890']) expect(validateLead('Demo', bad, 'Singapore', true), bad).toBe('mobile');
});

describe('Google Sheet', () => {
  const uuid = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
  const lead = (n = 1, more = {}) => ({ id: uuid(n), lang: 'zh', name: 'Demo', mobile: `01234567${String(n).padStart(2, '0')}`, state: 'Johor', tncAccepted: true, submittedAt: 'test', ...more });
  /** 用假的 Google 服務執行真正的 Apps Script / runs the real script against stand-in Google services */
  function server(token = 'secret') {
    const rows: unknown[][] = [], mails: { to: string; body: string }[] = [];
    const sheet = { getLastRow: () => rows.length, appendRow: (r: unknown[]) => rows.push(r.map((x) => (typeof x === 'string' ? x.replace(/^'/, '') : x))), getDataRange: () => ({ getValues: () => rows }) };
    const code = readFileSync('docs/lead-script.gs', 'utf8').replace("TOKEN = 'PASTE_TOKEN_HERE'", `TOKEN = '${token}'`);
    const doPost = new Function('SpreadsheetApp', 'LockService', 'MailApp', 'Session', 'ContentService', `${code}; return doPost;`)(
      { getActiveSpreadsheet: () => ({ getSheets: () => [sheet] }) }, { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) },
      { sendEmail: (m: never) => mails.push(m) }, { getEffectiveUser: () => ({ getEmail: () => 'owner@example.com' }) },
      { MimeType: { JSON: 1 }, createTextOutput: (t: string) => ({ setMimeType: () => t }) },
    );
    return { rows, mails, post: (d: object) => JSON.parse(doPost({ postData: { contents: JSON.stringify(d) } })) };
  }

  it('saves a lead once and tells the owner, never an address from the page', () => {
    const s = server();
    const d = { ...lead(), token: 'secret', backupEmail: 'attacker@example.com' };
    expect(s.post(d)).toEqual({ ok: true });
    expect(s.post(d)).toEqual({ ok: true });
    expect(s.rows).toHaveLength(2); // 標題列 + 一筆
    expect(s.rows[1].slice(1)).toEqual([uuid(1), 'Demo', '0123456701', 'Johor', 'zh', 'yes']);
    expect(s.mails.map((m) => m.to)).toEqual(['owner@example.com']);
    expect(s.mails[0].body).toContain('https://wa.me/60123456701');
  });
  it('saves Singapore numbers with a working WhatsApp link, however they are typed', () => {
    const s = server();
    ['+65 9123 4567', '91234567'].forEach((mobile, i) => expect(s.post({ ...lead(i + 1, { mobile, state: 'Singapore' }), token: 'secret' })).toEqual({ ok: true }));
    for (const m of s.mails) expect(m.body).toContain('https://wa.me/6591234567');
  });
  it('refuses wrong tokens, bots, missing consent and junk', () => {
    const s = server();
    for (const bad of [{ token: 'no' }, { website: 'x' }, { tncAccepted: false }, { mobile: '123' }, { name: 'see https://x.co' }, { id: '1' }]) expect(s.post({ ...lead(), token: 'secret', ...bad }).ok).toBe(false);
    expect(server('PASTE_TOKEN_HERE').post({ ...lead(), token: 'PASTE_TOKEN_HERE' }).ok).toBe(false);
    expect(s.rows).toHaveLength(0);
  });
  it('keeps leads through a dropped connection, then clears them from the device', async () => {
    const s = server();
    const store: Record<string, string> = {};
    vi.stubGlobal('localStorage', { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; }, removeItem: (k: string) => { delete store[k]; } });
    let online = false;
    vi.stubGlobal('fetch', async (_: string, o: { body: string }) => { if (!online) throw new Error('offline'); return { ok: true, json: async () => s.post(JSON.parse(o.body)) }; });
    Object.assign(LEAD_CONFIG, { sheetWebhookUrl: 'https://example.com', webhookToken: 'secret' });
    try {
      expect(submitLead(lead(1))).toBe('queued');
      await vi.waitFor(async () => { expect(submitLead(lead(2, { state: 'Perak' }))).toBe('queued'); });
      await new Promise((r) => setTimeout(r, 5));
      expect(s.rows).toHaveLength(0);
      online = true;
      await flushLeads();
      expect(s.rows).toHaveLength(3);
      expect(store['mysynergy-lead-queue']).toBeUndefined();
    } finally { Object.assign(LEAD_CONFIG, { sheetWebhookUrl: '', webhookToken: '' }); }
  });
});
