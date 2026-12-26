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
    const settings: Record<string, string> = token ? { TOKEN: token } : {};
    const sheet = { getLastRow: () => rows.length, appendRow: (r: unknown[]) => rows.push(r.map((x) => (typeof x === 'string' ? x.replace(/^'/, '') : x))), getDataRange: () => ({ getValues: () => rows }) };
    const code = readFileSync('docs/lead-script.gs', 'utf8');
    const { doGet, doPost, newToken } = new Function('SpreadsheetApp', 'LockService', 'MailApp', 'Session', 'ContentService', 'PropertiesService', 'Utilities', `${code}; return { doGet, doPost, newToken };`)(
      { getActiveSpreadsheet: () => ({ getSheets: () => [sheet] }) }, { getScriptLock: () => ({ tryLock: () => true, releaseLock: () => {} }) },
      { sendEmail: (m: never) => mails.push(m) }, { getEffectiveUser: () => ({ getEmail: () => 'owner@example.com' }) },
      { MimeType: { JSON: 1 }, createTextOutput: (t: string) => ({ setMimeType: () => t }) },
      { getScriptProperties: () => ({ getProperty: (k: string) => settings[k] ?? null, setProperty: (k: string, v: string) => { settings[k] = v; } }) },
      { getUuid: () => crypto.randomUUID() },
    );
    return { rows, mails, settings, newToken, open: () => JSON.parse(doGet()), post: (d: unknown) => JSON.parse(doPost({ postData: { contents: JSON.stringify(d) } })) };
  }
  /** 一台裝置的儲存空間，加上可以斷網的網路 / one device with storage and a connection that can drop */
  function device(s: ReturnType<typeof server>) {
    const store: Record<string, string> = {}, net = { online: true };
    vi.stubGlobal('localStorage', { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; }, removeItem: (k: string) => { delete store[k]; } });
    vi.stubGlobal('fetch', async (_: string, o: { body: string }) => { if (!net.online) throw new Error('offline'); return { ok: true, json: async () => s.post(JSON.parse(o.body)) }; });
    return { net, waiting: () => JSON.parse(store['mysynergy-lead-queue'] ?? '[]') as { id: string }[] };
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
  it('refuses bots, missing consent and junk for good', () => {
    const s = server();
    for (const bad of [{ website: 'x' }, { tncAccepted: false }, { mobile: '123' }, { name: 'see https://x.co' }, { id: '1' }]) expect(s.post({ ...lead(), token: 'secret', ...bad })).toEqual({ ok: false });
    expect(s.rows).toHaveLength(0);
  });
  it('saves nothing without the right token, and asks the site to keep the lead', () => {
    const s = server();
    for (const token of ['no', '', undefined]) expect(s.post({ ...lead(), token })).toEqual({ ok: false, retry: true });
    expect(s.post(null)).toEqual({ ok: false, retry: true });
    const empty = server('');
    for (const token of ['', undefined, 'null', 'undefined']) expect(empty.post({ ...lead(), token })).toEqual({ ok: false, retry: true });
    expect([...s.rows, ...empty.rows]).toHaveLength(0);
  });
  it('says at its address whether it is ready, and which version is live', () => {
    expect(server('').open()).toEqual({ ok: true, status: 'token missing', version: 2 });
    expect(server().open()).toEqual({ ok: true, status: 'ready', version: 2 });
  });
  it('sends the notice to TEAM_EMAIL when it is set', () => {
    const s = server();
    s.settings.TEAM_EMAIL = ' sales@example.com ';
    expect(s.post({ ...lead(), token: 'secret' })).toEqual({ ok: true });
    expect(s.mails.map((m) => m.to)).toEqual(['sales@example.com']);
  });

  describe('from the page', () => {
    const connect = (webhookToken = 'secret') => Object.assign(LEAD_CONFIG, { sheetWebhookUrl: 'https://example.com', webhookToken });
    const settle = () => new Promise((r) => setTimeout(r, 5));
    afterEach(() => { Object.assign(LEAD_CONFIG, { sheetWebhookUrl: '', webhookToken: '' }); });

    it('keeps leads through a dropped connection, then clears them from the device', async () => {
      const s = server(), d = device(s);
      connect();
      d.net.online = false;
      expect(submitLead(lead(1))).toBe('queued');
      await vi.waitFor(async () => { expect(submitLead(lead(2, { state: 'Perak' }))).toBe('queued'); });
      await settle();
      expect(s.rows).toHaveLength(0);
      d.net.online = true;
      await flushLeads();
      expect(s.rows).toHaveLength(3);
      expect(d.waiting()).toHaveLength(0);
    });
    it('loses no lead while the token is being changed', async () => {
      const s = server(), d = device(s);
      connect();
      s.newToken(); // Google 已經換了，網站還是舊的 / Google has the new one, the site still has the old one
      expect(s.settings.TOKEN).toMatch(/^[0-9a-f]{32}$/);
      submitLead(lead(1));
      await settle();
      expect(s.rows).toHaveLength(0);
      expect(d.waiting().map((l) => l.id)).toEqual([uuid(1)]);
      connect(s.settings.TOKEN); // 網站重新部署，客人再打開頁面 / the site is updated and the page opened again
      await flushLeads();
      expect(s.rows).toHaveLength(2);
      expect(s.rows[1][1]).toBe(uuid(1));
      expect(d.waiting()).toHaveLength(0);
    });
    it('does not keep a lead that was refused for good', async () => {
      const s = server(), d = device(s);
      connect();
      submitLead(lead(1, { name: 'see https://x.co' }));
      await settle();
      expect(s.rows).toHaveLength(0);
      expect(d.waiting()).toHaveLength(0);
    });
  });
});
