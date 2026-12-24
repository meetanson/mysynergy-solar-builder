/**
 * 太陽能自選：把客人的聯絡資料存進這份 Google Sheet，並寄 email 通知。
 * 貼到 Google Sheet 的「擴充功能 → Apps Script」。步驟見 docs/LEAD_CAPTURE_SETUP.md。
 */
const TOKEN = 'PASTE_TOKEN_HERE'; // 和 src/lib/lead.ts 的 webhookToken 一樣
const TEAM_EMAIL = '';            // 新名單通知誰；空白 = 寄給部署這支程式的帳號。不要改成從網頁傳進來
const DAILY_LIMIT = 500;          // 每天最多收幾筆，防止有人亂灌
const HEAD = ['time', 'id', 'name', 'mobile', 'state', 'language', 'consent'];

/** 用瀏覽器打開網址時看到 ready，就代表部署成功 / shows "ready" when opened in a browser */
function doGet() { return out_({ ok: true, status: TOKEN === 'PASTE_TOKEN_HERE' ? 'token missing' : 'ready' }); }

function doPost(e) {
  let d;
  try { d = clean_(JSON.parse(e.postData.contents)); } catch (err) { return out_({ ok: false }); }
  if (!d) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return out_({ ok: false, retry: true });
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) sh.appendRow(HEAD);
    const rows = sh.getDataRange().getValues().slice(1);
    if (rows.some((r) => r[1] === d.id)) return out_({ ok: true }); // 斷網重送的同一筆 / a retry of a saved lead
    const today = new Date().toDateString();
    const todays = rows.filter((r) => new Date(r[0]).toDateString() === today);
    // 同一個號碼一天最多 5 筆 / at most five a day from one number
    if (todays.length >= DAILY_LIMIT || todays.filter((r) => digits_(r[3]) === digits_(d.mobile)).length >= 5) return out_({ ok: false });
    sh.appendRow([new Date(), d.id, d.name, d.mobile, d.state, d.lang, 'yes'].map(cell_));
    // 先存再通知，通知失敗也不會丟名單 / saved first, so a failed notice never loses a lead
    try {
      const to = TEAM_EMAIL || Session.getEffectiveUser().getEmail();
      MailApp.sendEmail({ to: to, subject: 'New solar lead: ' + d.name, body: [d.name, d.mobile, d.state, 'https://wa.me/' + digits_(d.mobile)].join('\n') });
    } catch (err) { /* 名單已存 */ }
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, retry: true });
  } finally { lock.releaseLock(); }
}

/** 只收認得的欄位 / only known, valid fields get through */
function clean_(d) {
  if (TOKEN === 'PASTE_TOKEN_HERE' || d.token !== TOKEN || String(d.website || '').trim()) return null;
  const o = { id: String(d.id || ''), name: String(d.name || '').replace(/[\r\n<>]/g, ' ').trim(), mobile: String(d.mobile || '').trim(), state: String(d.state || '').trim(), lang: String(d.lang || '') };
  if (!/^[0-9a-f-]{36}$/.test(o.id) || o.name.length < 2 || o.name.length > 60 || /https?:|www\.|\/\//i.test(o.name)) return null;
  // 馬來西亞手機 01…，或新加坡手機 8／9 開頭 / Malaysian or Singapore mobile numbers
  if (!/^((\+?60|0)1\d{8,9}|(\+?65)?[89]\d{7})$/.test(o.mobile.replace(/[\s-]/g, ''))) return null;
  if (!/^[A-Za-z ]{4,20}$/.test(o.state) || !['zh', 'en', 'ms'].includes(o.lang) || d.tncAccepted !== true) return null;
  return o;
}
function digits_(x) { return String(x).replace(/\D/g, '').replace(/^0/, '60').replace(/^([89]\d{7})$/, '65$1'); }
// 開頭是 = + - @ 0 的文字會被當成公式或數字 / keep these as plain text
function cell_(x) { return typeof x === 'string' && /^[=+\-@0]/.test(x) ? "'" + x : x; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
