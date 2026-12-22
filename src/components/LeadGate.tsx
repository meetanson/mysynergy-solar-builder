import { motion } from 'framer-motion';
import { HouseArt } from './HouseArt';
import { useT } from '../i18n/LanguageContext';
import { useState } from 'react';
import { LEAD_CONFIG, MY_STATES, submitLead, validateLead } from '../lib/lead';

const T = {
  title: ['先留個聯絡方式', 'Your contact details', 'Maklumat hubungan anda'],
  sub: ['填好資料即可開始組裝你的太陽能套餐，報價僅供參考。', 'Enter your details to build a solar package and get an estimate.', 'Isi maklumat anda untuk membina pakej solar dan mendapatkan anggaran.'],
  preview: ['預覽模式，請使用範例資料。聯絡資料不會傳送或儲存。', 'Preview mode. Use sample details. Contact information is neither sent nor saved.', 'Mod pratonton. Gunakan maklumat contoh. Maklumat hubungan tidak dihantar atau disimpan.'],
  local: ['瀏覽器只會記住你已完成此步驟，並保留你儲存的報價與語言設定。', 'This browser remembers that you completed this step, your saved quotes and your language preference.', 'Pelayar ini mengingati status langkah ini, sebut harga yang disimpan dan pilihan bahasa anda.'],
  previewTerms: [
    '我明白本預覽僅供參考。實際價格及發電量會因現場勘查、天氣、屋頂方向與遮蔽而異。',
    'I understand this is an estimate. Final pricing requires a site survey. Generation depends on weather, roof orientation and shade.',
    'Saya faham ini hanya anggaran. Harga akhir tertakluk pada tinjauan tapak. Penjanaan bergantung pada cuaca, arah bumbung dan teduhan.',
  ],
  name: ['名字', 'Name', 'Nama'],
  mobile: ['手機號碼 (WhatsApp)', 'Mobile number (WhatsApp)', 'Nombor telefon (WhatsApp)'],
  state: ['州屬或地區', 'State or region', 'Negeri atau wilayah'],
  pick: ['請選擇州屬', 'Select state', 'Pilih negeri'],
  tnc: [
    '我同意條款：本頁報價僅供參考，實際價格以現場勘查後報價為準；發電量為估算值，會因天氣、屋頂方向與遮蔽而不同，不保證實際發電量。My Synergy 可就此報價聯絡我。',
    'I agree: quotes here are for reference only; final pricing is subject to a site survey. Generation figures are estimates and vary with weather, roof direction and shading, and are not guaranteed. My Synergy may contact me about this quote.',
    'Saya bersetuju bahawa sebut harga ini hanya sebagai rujukan. Harga akhir tertakluk pada tinjauan tapak. Penjanaan tenaga ialah anggaran yang bergantung pada cuaca, arah bumbung dan teduhan, tanpa jaminan. My Synergy boleh menghubungi saya mengenai sebut harga ini.',
  ],
  privacyLink: ['個人資料保護說明 (PDPA)', 'Privacy notice (PDPA)', 'Notis privasi (PDPA)'],
  privacy: [
    '依馬來西亞《個人資料保護法》(PDPA)：我們收集你的名字、手機號碼與所在地區，僅用於提供太陽能報價及就此報價與你聯絡。資料儲存在 My Synergy 的 Google Sheet，僅限相關人員存取，不會出售或提供給第三方作行銷用途。資料保留至報價跟進結束或你要求刪除為止；你可隨時聯絡我們查閱、更正或刪除你的資料' + (LEAD_CONFIG.privacyContact ? `（${LEAD_CONFIG.privacyContact}）` : '（聯絡方式待公佈）') + '。提交表格即表示你同意上述收集與使用。',
    'Under Malaysia’s Personal Data Protection Act (PDPA): we collect your name, mobile number and state/region solely to provide a solar quote and contact you about it. Data is stored in a My Synergy Google Sheet with staff-only access and is never sold or shared with third parties for marketing. We keep it until quote follow-up ends or you ask us to delete it; you may request access, correction or deletion at any time' + (LEAD_CONFIG.privacyContact ? ` via ${LEAD_CONFIG.privacyContact}` : ' (contact to be published)') + '. Submitting this form means you consent to this collection and use.',
    'Di bawah Akta Perlindungan Data Peribadi Malaysia (PDPA), kami mengumpul nama, nombor telefon dan negeri anda hanya untuk menyediakan sebut harga solar dan menghubungi anda mengenainya. Data disimpan dalam Google Sheet My Synergy dengan akses terhad kepada kakitangan berkaitan dan tidak dijual atau dikongsi untuk pemasaran. Data disimpan sehingga susulan selesai atau anda meminta pemadaman. Untuk melihat, membetulkan atau memadam data, hubungi kami' + (LEAD_CONFIG.privacyContact ? ' melalui ' + LEAD_CONFIG.privacyContact : ' (maklumat hubungan akan diumumkan)') + '. Dengan menghantar borang ini, anda bersetuju dengan pengumpulan dan penggunaan tersebut.',
  ],
  cta: ['開始組裝', 'Start building', 'Mula bina'],
  err: {
    name: ['請填寫名字', 'Enter your name', 'Masukkan nama anda'],
    mobile: ['請填寫有效的馬來西亞手機號碼', 'Enter a valid Malaysian mobile number', 'Masukkan nombor telefon bimbit Malaysia yang sah'],
    state: ['請選擇地區', 'Select your state', 'Pilih negeri anda'],
    tnc: ['請先同意條款', 'Accept the terms to continue', 'Sila terima syarat untuk meneruskan'],
  },
};

function SolarVisual() {
  return (
    <div className="flex items-center justify-center rounded-3xl bg-gradient-to-br from-sky-100 via-teal-50 to-amber-50 p-2 lg:p-10" aria-hidden="true">
      <div className="h-28 w-full max-w-sm lg:h-auto">
        <HouseArt />
      </div>
    </div>
  );
}

export function LeadGate({ onDone }: { onDone: () => void }) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [state, setState] = useState('');
  const [tnc, setTnc] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot — humans never see this
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [error, setError] = useState<keyof typeof T.err | null>(null);
  const [busy, setBusy] = useState(false);
  const { lang } = useT();
  const i = lang === 'zh' ? 0 : lang === 'en' ? 1 : 2;
  const preview = !LEAD_CONFIG.sheetWebhookUrl;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateLead(name, mobile, state, tnc);
    if (err) {
      setError(err);
      e.currentTarget.querySelector<HTMLElement>(`[name="${err}"]`)?.focus();
      return;
    }
    setBusy(true);
    try {
      await submitLead({ name: name.trim(), mobile: mobile.trim(), state, tncAccepted: true, submittedAt: new Date().toISOString() }, website);
    } catch { /* never block the quote on lead delivery */ }
    onDone();
  };

  const field = 'w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15';
  return (
    <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mx-auto grid max-w-xl gap-3 px-4 py-4 sm:px-6 lg:max-w-5xl lg:grid-cols-2 lg:gap-6 lg:py-8">
      <SolarVisual />
      <form onSubmit={submit} onChange={() => setError(null)} className="relative rounded-3xl border border-zinc-200/80 min-w-0 bg-white p-4 shadow-sm sm:p-8" noValidate>
        <h1 className="font-display text-2xl font-semibold tracking-[-0.02em]">{T.title[i]}</h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-500">{preview ? T.preview[i] : T.sub[i]}</p>
        <div className="mt-6 space-y-4">
          <label className="block text-sm font-medium">{T.name[i]}
            <input className={`${field} mt-1.5`} name="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete={preview ? 'off' : 'name'} placeholder="e.g. Ahmad / 陳小明" />
          </label>
          <label className="block text-sm font-medium">{T.mobile[i]}
            <input className={`${field} mt-1.5`} name="mobile" value={mobile} onChange={(e) => setMobile(e.target.value)} type="tel" autoComplete={preview ? 'off' : 'tel'} inputMode="tel" placeholder={preview ? '012-3456789' : '01x-xxxxxxx'} />
          </label>
          <label className="block text-sm font-medium">{T.state[i]}
            <select className={`${field} mt-1.5`} name="state" value={state} onChange={(e) => setState(e.target.value)}>
              <option value="">{T.pick[i]}</option>
              {MY_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          {/* Honeypot: hidden from humans, bots that autofill it are dropped */}
          <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label>Website
              <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-zinc-50 p-4 text-[13px] leading-relaxed text-zinc-600">
            <input name="tnc" type="checkbox" checked={tnc} onChange={(e) => setTnc(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-teal-600" />
            <span>{preview ? T.previewTerms[i] : T.tnc[i]}</span>
          </label>
          <div className="text-[13px] leading-relaxed text-zinc-500">
            <button type="button" onClick={() => setShowPrivacy((v) => !v)} aria-expanded={showPrivacy}
              className="font-medium text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-800">
              {T.privacyLink[i]}
            </button>
            {showPrivacy && (
              <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                className="mt-2 rounded-xl border border-zinc-100 bg-zinc-50/60 p-4">
                {preview ? T.local[i] : T.privacy[i]}
              </motion.p>
            )}
          </div>
          {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-medium text-red-600" role="alert">{T.err[error][i]}</motion.p>}
          <motion.button type="submit" disabled={busy} whileTap={{ scale: 0.98 }}
            className="w-full rounded-full bg-teal-600 py-3.5 text-base font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60">
            {busy ? '…' : T.cta[i]}
          </motion.button>
        </div>
      </form>
    </motion.main>
  );
}
