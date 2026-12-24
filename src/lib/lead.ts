// Lead capture config. Fill these in to go live — see docs/LEAD_CAPTURE_SETUP.md
export const LEAD_CONFIG = {
  // Google Apps Script Web App URL that appends rows to the Google Sheet in Drive.
  sheetWebhookUrl: '', // TODO: paste Apps Script deployment URL
  // The backup email address lives in the Apps Script (TEAM_EMAIL), never here:
  // this file ships to every visitor.
  // Shared secret for webhook spam protection. Generate a long random string,
  // paste the SAME value into the Apps Script (LEAD_TOKEN) — see setup doc.
  // NOTE: anything shipped in front-end JS is visible to visitors, so this only
  // stops casual/script-kiddie spam, not a determined attacker. Real protection
  // = server-side checks in Apps Script (token + honeypot + rate limit) and,
  // if spam persists, reCAPTCHA (documented, optional).
  webhookToken: '', // TODO: paste shared token (same value in Apps Script)
  // PDPA privacy contact for data access/deletion requests (TBD by Anson).
  privacyContact: '', // TODO: e.g. 'privacy@example.com' or WhatsApp number
};

export const MY_STATES = [
  'Johor', 'Kedah', 'Kelantan', 'Melaka', 'Negeri Sembilan', 'Pahang',
  'Perak', 'Perlis', 'Pulau Pinang', 'Sabah', 'Sarawak', 'Selangor',
  'Terengganu', 'Kuala Lumpur', 'Labuan', 'Putrajaya', 'Singapore',
] as const;

export interface Lead { id: string; lang: string; name: string; mobile: string; state: string; tncAccepted: boolean; submittedAt: string; }

// --- Client-side spam guards (defence in depth; server re-checks) ---
const GUARD_KEY = 'mysynergy-lead-guard';
const MAX_PER_HOUR = 3;          // submissions per mobile number per hour; one booth tablet serves many people
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // same mobile+state within 10 min = duplicate

/** 只存號碼的代碼，不把別人的電話留在攤位平板 / a short code, so a shared tablet never keeps phone numbers */
const code = (mobile: string) => [...mobile.replace(/\D/g, '').replace(/^60/, '0').replace(/^65(?=[89]\d{7}$)/, '')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 16777213, 7);

interface GuardState { sent: { mobile: number; state: string; at: number }[]; }

function readGuard(): GuardState {
  try {
    const raw = localStorage.getItem(GUARD_KEY);
    const g = raw ? (JSON.parse(raw) as GuardState) : null;
    if (Array.isArray(g?.sent)) return g;
  } catch { /* private mode */ }
  return { sent: [] };
}

function writeGuard(g: GuardState) {
  try { localStorage.setItem(GUARD_KEY, JSON.stringify(g)); } catch { /* ignore */ }
}

/** Returns 'rate' | 'duplicate' if this submission should be silently dropped. */
export function spamGuard(lead: Lead): 'rate' | 'duplicate' | null {
  const now = Date.now();
  const mobile = code(lead.mobile);
  const sent = readGuard().sent.filter((x) => now - x.at < 60 * 60 * 1000);
  const mine = sent.filter((x) => x.mobile === mobile);
  if (mine.some((x) => x.state === lead.state && now - x.at < DUPLICATE_WINDOW_MS)) return 'duplicate';
  if (mine.length >= MAX_PER_HOUR) return 'rate';
  writeGuard({ sent: [...sent, { mobile, state: lead.state, at: now }] });
  return null;
}

export type LeadField = 'name' | 'mobile' | 'state' | 'tnc';

/** 一次回報所有有問題的欄位，依畫面順序 / every invalid field, in screen order */
export function invalidFields(name: string, mobile: string, state: string, tnc: boolean): LeadField[] {
  const bad: LeadField[] = [];
  if (validateLead(name, '0123456789', 'x', true)) bad.push('name');
  if (validateLead('ok', mobile, 'x', true)) bad.push('mobile');
  if (!state) bad.push('state');
  if (!tnc) bad.push('tnc');
  return bad;
}

export function validateLead(name: string, mobile: string, state: string, tnc: boolean): 'name' | 'mobile' | 'state' | 'tnc' | null {
  if (name.trim().length < 2) return 'name';
  const digits = mobile.replace(/[\s-]/g, '');
  // 馬來西亞手機 01…，或新加坡手機 8／9 開頭 / Malaysian or Singapore mobile numbers
  if (!/^((\+?60|0)1\d{8,9}|(\+?65)?[89]\d{7})$/.test(digits)) return 'mobile';
  if (!state) return 'state';
  if (!tnc) return 'tnc';
  return null;
}

export type SubmitResult = 'queued' | 'preview' | 'dropped';
const QUEUE_KEY = 'mysynergy-lead-queue';

function readQueue(): Lead[] {
  try {
    const q = JSON.parse(localStorage.getItem(QUEUE_KEY) ?? '[]');
    return Array.isArray(q) ? q : [];
  } catch { return []; }
}
function writeQueue(q: Lead[]) {
  try {
    if (q.length) localStorage.setItem(QUEUE_KEY, JSON.stringify(q));
    else localStorage.removeItem(QUEUE_KEY);
  } catch { /* private mode */ }
}

/** true = the server answered (saved or refused); false = try again later */
async function post(lead: Lead): Promise<boolean> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 12000);
  try {
    // text/plain avoids a CORS preflight, which Apps Script cannot answer
    const res = await fetch(LEAD_CONFIG.sheetWebhookUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ ...lead, token: LEAD_CONFIG.webhookToken }), signal: stop.signal });
    if (!res.ok) return false;
    const body = (await res.json()) as { ok?: boolean; retry?: boolean };
    return Boolean(body.ok) || !body.retry;
  } catch {
    return false;
  } finally { clearTimeout(timer); }
}

let flushing = false;
/** 送出還沒送到的名單，斷網會留到下次 / send what is waiting; the server ignores repeated ids */
export async function flushLeads() {
  if (flushing || !LEAD_CONFIG.sheetWebhookUrl) return;
  flushing = true;
  try {
    for (let next = readQueue()[0]; next; next = readQueue()[0]) {
      const { id } = next;
      if (!(await post(next))) break;
      writeQueue(readQueue().filter((l) => l.id !== id));
    }
  } finally { flushing = false; }
}

/** 客人不用等網路：先記下來，背景送出 / never makes the visitor wait for the network */
export function submitLead(lead: Lead, honeypot = ''): SubmitResult {
  // Honeypot: real users never see the hidden field. Bots that fill it get a fake success.
  if (honeypot.trim() !== '') return 'dropped';
  if (LEAD_CONFIG.sheetWebhookUrl && spamGuard(lead)) return 'dropped';
  try { localStorage.setItem('mysynergy-lead', LEAD_CONFIG.sheetWebhookUrl ? 'complete' : 'preview'); } catch { /* private mode */ }
  if (!LEAD_CONFIG.sheetWebhookUrl) return 'preview';
  writeQueue([...readQueue(), lead]);
  if (!readQueue().some((l) => l.id === lead.id)) void post(lead); // storage blocked: send directly
  else void flushLeads();
  return 'queued';
}
