import { BuildingArt } from './Buildings';
import { Tilt } from './Tilt';
import { TextureButton } from './vendor/texture-button';
import { COMPANY } from '../config/contact';
import { useT } from '../i18n/LanguageContext';
import { useState } from 'react';
import { LEAD_CONFIG, MY_STATES, invalidFields, submitLead, type LeadField } from '../lib/lead';

const T = {
  head: ['自己组太阳能，\n看每月省多少电费', 'Build your own solar system and see what it saves', 'Bina sistem solar anda dan lihat penjimatannya'],
  title: ['先留个联络方式', 'Your contact details', 'Maklumat hubungan anda'],
  sub: ['填好资料即可开始组装你的太阳能套餐，报价仅供参考。', 'Enter your details to build a solar package and get an estimate.', 'Isi maklumat anda untuk membina pakej solar dan mendapatkan anggaran.'],
  preview: ['预览模式，请使用示例资料。联络资料不会发送或保存。', 'Preview mode. Use sample details. Contact information is neither sent nor saved.', 'Mod pratonton. Gunakan maklumat contoh. Maklumat hubungan tidak dihantar atau disimpan.'],
  local: ['浏览器只会记住你已完成此步骤，并保留你保存的报价与语言设定。', 'This browser remembers that you completed this step, your saved quotes and your language preference.', 'Pelayar ini mengingati status langkah ini, sebut harga yang disimpan dan pilihan bahasa anda.'],
  previewTerms: [
    '我明白本预览仅供参考。实际价格及发电量会因现场勘察、天气、屋顶方向与遮挡而异。',
    'I understand this is an estimate. Final pricing requires a site survey. Generation depends on weather, roof orientation and shade.',
    'Saya faham ini hanya anggaran. Harga akhir tertakluk pada tinjauan tapak. Penjanaan bergantung pada cuaca, arah bumbung dan teduhan.',
  ],
  name: ['名字', 'Name', 'Nama'],
  mobile: ['手机号码 (WhatsApp)', 'Mobile number (WhatsApp)', 'Nombor telefon (WhatsApp)'],
  state: ['州属或地区', 'State or region', 'Negeri atau wilayah'],
  pick: ['请选择州属', 'Select state', 'Pilih negeri'],
  tnc: [
    `我同意条款：本页报价仅供参考，实际价格以现场勘察后报价为准；发电量为估算值，会因天气、屋顶方向与遮挡而不同，不保证实际发电量。${COMPANY} 可就此报价联络我。`,
    `I agree: quotes here are for reference only; final pricing is subject to a site survey. Generation figures are estimates and vary with weather, roof direction and shading, and are not guaranteed. ${COMPANY} may contact me about this quote.`,
    `Saya bersetuju bahawa sebut harga ini hanya sebagai rujukan. Harga akhir tertakluk pada tinjauan tapak. Penjanaan tenaga ialah anggaran yang bergantung pada cuaca, arah bumbung dan teduhan, tanpa jaminan. ${COMPANY} boleh menghubungi saya mengenai sebut harga ini.`,
  ],
  privacyLink: ['个人资料保护说明 (PDPA)', 'Privacy notice (PDPA)', 'Notis privasi (PDPA)'],
  privacy: [
    `依马来西亚《个人资料保护法》(PDPA)：我们收集你的名字、手机号码与所在地区，仅用于提供太阳能报价及就此报价与你联络。资料保存在 ${COMPANY} 的 Google Sheet，仅限相关人员查看，不会出售或提供给第三方作营销用途。资料保留至报价跟进结束或你要求删除为止；你可随时联络我们查阅、更正或删除你的资料` + (LEAD_CONFIG.privacyContact ? `（${LEAD_CONFIG.privacyContact}）` : '（联络方式待公布）') + '。提交表格即表示你同意上述收集与使用。',
    `Under Malaysia’s Personal Data Protection Act (PDPA): we collect your name, mobile number and state/region solely to provide a solar quote and contact you about it. Data is stored in a Google Sheet owned by ${COMPANY} with staff-only access and is never sold or shared with third parties for marketing. We keep it until quote follow-up ends or you ask us to delete it; you may request access, correction or deletion at any time` + (LEAD_CONFIG.privacyContact ? ` via ${LEAD_CONFIG.privacyContact}` : ' (contact to be published)') + '. Submitting this form means you consent to this collection and use.',
    `Di bawah Akta Perlindungan Data Peribadi Malaysia (PDPA), kami mengumpul nama, nombor telefon dan negeri anda hanya untuk menyediakan sebut harga solar dan menghubungi anda mengenainya. Data disimpan dalam Google Sheet ${COMPANY} dengan akses terhad kepada kakitangan berkaitan dan tidak dijual atau dikongsi untuk pemasaran. Data disimpan sehingga susulan selesai atau anda meminta pemadaman. Untuk melihat, membetulkan atau memadam data, hubungi kami` + (LEAD_CONFIG.privacyContact ? ' melalui ' + LEAD_CONFIG.privacyContact : ' (maklumat hubungan akan diumumkan)') + '. Dengan menghantar borang ini, anda bersetuju dengan pengumpulan dan penggunaan tersebut.',
  ],
  cta: ['开始组装', 'Start building', 'Mula bina'],
  err: {
    name: ['请填写名字', 'Enter your name', 'Masukkan nama anda'],
    mobile: ['请填写有效的马来西亚手机号码', 'Enter a valid Malaysian mobile number', 'Masukkan nombor telefon bimbit Malaysia yang sah'],
    state: ['请选择地区', 'Select your state', 'Pilih negeri anda'],
    tnc: ['请先同意条款', 'Accept the terms to continue', 'Sila terima syarat untuk meneruskan'],
  },
};

function Intro({ head }: { head: string }) {
  return (
    <div className="relative h-32 overflow-hidden rounded-2xl bg-sky lg:h-auto lg:min-h-[560px]">
      <Tilt className="absolute inset-y-0 right-0 w-[58%] lg:inset-0 lg:w-full" max={3}>
        <BuildingArt caseType="residential" />
      </Tilt>
      <h1 className="relative z-10 flex h-full w-[62%] items-center whitespace-pre-line bg-gradient-to-r from-sky from-75% to-transparent p-4 font-display text-base font-semibold leading-snug text-ink lg:h-auto lg:w-full lg:max-w-[18ch] lg:bg-none lg:p-8 lg:text-4xl lg:leading-tight lg:tracking-[-0.01em]">{head}</h1>
    </div>
  );
}

function FieldError({ id, text }: { id: string; text?: string }) {
  return text ? <p id={id} className="mt-1.5 text-sm font-medium text-red-700">{text}</p> : null;
}

export function LeadGate({ onDone }: { onDone: () => void }) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [state, setState] = useState('');
  const [tnc, setTnc] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot — humans never see this
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [errors, setErrors] = useState<LeadField[]>([]);
  const [busy, setBusy] = useState(false);
  const { lang } = useT();
  const i = lang === 'zh' ? 0 : lang === 'en' ? 1 : 2;
  const preview = !LEAD_CONFIG.sheetWebhookUrl;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const bad = invalidFields(name, mobile, state, tnc);
    setErrors(bad);
    if (bad.length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus();
      return;
    }
    setBusy(true);
    try {
      await submitLead({ name: name.trim(), mobile: mobile.trim(), state, tncAccepted: true, submittedAt: new Date().toISOString() }, website);
    } catch { /* never block the quote on lead delivery */ }
    onDone();
  };

  const clear = (f: LeadField) => setErrors((list) => list.filter((x) => x !== f));
  const err = (f: LeadField) => (errors.includes(f) ? T.err[f][i] : undefined);
  const invalid = (f: LeadField) => ({ 'aria-invalid': errors.includes(f) || undefined, 'aria-describedby': errors.includes(f) ? `lead-${f}-error` : undefined });
  const field = (f: LeadField) => `ui mt-1.5 min-h-12 w-full rounded-xl border bg-white px-4 text-base text-ink placeholder:text-zinc-500 ${errors.includes(f) ? 'border-red-700' : 'border-zinc-400 hover:border-zinc-500'}`;
  return (
    <main className="fade-in mx-auto grid max-w-xl gap-3 px-4 py-3 sm:px-6 lg:max-w-5xl lg:grid-cols-2 lg:gap-6 lg:py-8">
      <Intro head={T.head[i]} />
      <form onSubmit={submit} className="relative min-w-0 rounded-2xl border border-zinc-200/80 bg-white p-4 sm:p-8" noValidate>
        <h2 className="font-display text-lg font-semibold sm:text-xl">{T.title[i]}</h2>
        <p className="mt-1 text-sm leading-relaxed text-zinc-600">{preview ? T.preview[i] : T.sub[i]}</p>
        <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-4">
          <div>
            <label htmlFor="lead-name" className="block text-sm font-medium">{T.name[i]}</label>
            <input id="lead-name" className={field('name')} name="name" value={name} onChange={(e) => { setName(e.target.value); clear('name'); }} autoComplete={preview ? 'off' : 'name'} placeholder="Ahmad / 陈小明" {...invalid('name')} />
            <FieldError id="lead-name-error" text={err('name')} />
          </div>
          <div>
            <label htmlFor="lead-mobile" className="block text-sm font-medium">{T.mobile[i]}</label>
            <input id="lead-mobile" className={field('mobile')} name="mobile" value={mobile} onChange={(e) => { setMobile(e.target.value); clear('mobile'); }} type="tel" autoComplete={preview ? 'off' : 'tel'} inputMode="tel" placeholder="012-3456789" {...invalid('mobile')} />
            <FieldError id="lead-mobile-error" text={err('mobile')} />
          </div>
          <div>
            <label htmlFor="lead-state" className="block text-sm font-medium">{T.state[i]}</label>
            <select id="lead-state" className={field('state')} name="state" value={state} onChange={(e) => { setState(e.target.value); clear('state'); }} {...invalid('state')}>
              <option value="">{T.pick[i]}</option>
              {MY_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <FieldError id="lead-state-error" text={err('state')} />
          </div>
          {/* Honeypot: hidden from humans, bots that autofill it are dropped */}
          <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label>Website
              <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>
          <div>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-zinc-700">
              <input name="tnc" type="checkbox" checked={tnc} onChange={(e) => { setTnc(e.target.checked); clear('tnc'); }} className="mt-0.5 h-5 w-5 shrink-0 accent-ink" {...invalid('tnc')} />
              <span>{preview ? T.previewTerms[i] : T.tnc[i]}</span>
            </label>
            <FieldError id="lead-tnc-error" text={err('tnc')} />
          </div>
          <div className="text-[13px] leading-relaxed text-zinc-500">
            <button type="button" onClick={() => setShowPrivacy((v) => !v)} aria-expanded={showPrivacy}
              className="ui min-h-11 font-medium text-zinc-700 underline decoration-zinc-400 underline-offset-4 hover:text-ink">
              {T.privacyLink[i]}
            </button>
            {showPrivacy && (
              <p className="fade-in mt-2 rounded-xl border border-zinc-100 bg-zinc-50/60 p-4">
                {preview ? T.local[i] : T.privacy[i]}
              </p>
            )}
          </div>
          <TextureButton type="submit" disabled={busy} className="w-full text-base">
            {busy ? '…' : T.cta[i]}
          </TextureButton>
        </div>
      </form>
    </main>
  );
}
