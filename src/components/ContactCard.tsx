import { useState } from 'react';
import { BOOTH } from '../config/booth';
import { CONTACT } from '../config/contact';
import { useT } from '../i18n/LanguageContext';
import { hasLeadGate } from '../lib/lead';
import { ScanCode } from './ScanCode';

function WhatsAppButton({ href }: { href: string }) {
  const { t } = useT();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="ui inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#0B7A5B] px-5 text-base font-semibold text-white hover:bg-[#096A4F] active:scale-[0.98] active:bg-[#075A43]"
    >
      <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M2.8 17.2l1-3.7a7.4 7.4 0 1 1 2.8 2.7Z" strokeLinejoin="round" />
        <path d="M7.4 6.600c-1 .9-.6 2.600.9 4.200s3.300 2.300 4.300 1.300l.4-.8-1.700-1.100-.8.7c-.8-.3-1.500-1-1.800-1.800l.7-.8-1-1.800Z" fill="currentColor" stroke="none" />
      </svg>
      {t('contactWhatsapp')}
    </a>
  );
}

/**
 * 報價完成後的下一步：WhatsApp 傳配置 + email / next step after a quote: WhatsApp the setup, or email
 * scanText 是精簡版，給展覽的 QR code 用 / a shorter version for the booth QR code
 */
export function ContactCard({ quoteText, scanText }: { quoteText: string; scanText: string }) {
  const { t } = useT();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const wa = CONTACT.whatsapp.replace(/\D/g, '');
  const link = (text: string) => (wa ? `https://wa.me/${wa}?text=${encodeURIComponent(text)}` : '');
  const who = [[t('contactName'), name], [t('contactArea'), area]].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`).join('\n');
  const waHref = link([t('waGreeting'), who, quoteText].filter(Boolean).join('\n\n'));
  const field = 'ui mt-1 min-h-11 w-full rounded-xl border border-zinc-400 bg-surface px-3 text-base text-ink placeholder:text-zinc-500 hover:border-zinc-500';

  // 還沒填聯絡方式就不顯示 / hidden until contact details are filled in
  if (!waHref && !CONTACT.email) return null;

  const copyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // 剪貼簿被擋就改成選取文字 / clipboard blocked: select the address instead
      const el = e.currentTarget.parentElement?.querySelector('[data-email]');
      if (el) window.getSelection()?.selectAllChildren(el);
    }
  };

  // 展覽模式：共用平板的客人掃 QR code，用自己手機的客人直接按按鈕（手機上按鈕排在前面）
  // booth mode: scan from the shared tablet, or tap the button on your own phone, where it comes first
  if (BOOTH && wa) {
    return (
      <section aria-labelledby="contact-title" className="flex flex-col gap-5 rounded-xl border border-amber-line bg-amber-soft p-4 sm:flex-row sm:items-center sm:gap-6">
        <div className="min-w-0 flex-1 sm:order-last">
          <h3 id="contact-title" className="font-display text-lg font-semibold tracking-[-0.02em]">{t('contactTitle')}</h3>
          <p className="mt-1 text-sm leading-[1.6] text-zinc-600 sm:hidden">{t('contactBody')}</p>
          <p className="mt-2 hidden text-base leading-[1.6] text-zinc-700 sm:block">{t('scanBody')}</p>
          <div className="mt-4 flex flex-col gap-2.5">
            <WhatsAppButton href={link(`${t('scanGreeting')}\n\n${quoteText}`)} />
            <p className="tnum select-all text-center text-sm text-zinc-600">{CONTACT.whatsappLabel}</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 sm:w-[280px] sm:shrink-0">
          <ScanCode value={link(`${t('scanGreeting')}\n${scanText}`)} label={t('scanLabel')} />
          <p className="text-center text-sm leading-[1.6] text-zinc-600 sm:hidden">{t('scanBody')}</p>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="contact-title" className="rounded-xl border border-amber-line bg-amber-soft p-4">
      <h3 id="contact-title" className="font-display text-lg font-semibold tracking-[-0.02em]">{t('contactTitle')}</h3>
      <p className="mt-1 text-sm leading-[1.6] text-zinc-600">{t('contactBody')}</p>
      {/* 開頭已經填過聯絡表單就不再問 / skipped when the contact form already asked */}
      {waHref && !hasLeadGate() ? (
        <div className="mt-3">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <label className="block min-w-0">
              {t('contactName')} <span className="text-zinc-600">{t('contactOpt')}</span>
              <input className={field} value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="name" />
            </label>
            <label className="block min-w-0">
              {t('contactArea')} <span className="text-zinc-600">{t('contactOpt')}</span>
              <input className={field} value={area} onChange={(e) => setArea(e.target.value)} maxLength={80} autoComplete="address-level2" placeholder={t('contactAreaPh')} />
            </label>
          </div>
          <p className="mt-2 text-xs leading-[1.6] text-zinc-600">{t('contactPrivacy')}</p>
        </div>
      ) : null}
      <div className="mt-3 flex flex-col gap-2.5">
        {waHref ? (
          <WhatsAppButton href={waHref} />
        ) : null}
        {waHref ? <p className="tnum select-all text-center text-sm text-zinc-600">{CONTACT.whatsappLabel}</p> : null}
        {CONTACT.email ? (
          <div className="flex min-h-[44px] items-center gap-2 rounded-full bg-surface px-4 text-sm border border-amber-line">
            {/* 手機上分兩行，email 才不會被截斷 / two lines on phones so the address is never cut off */}
            <div className="flex min-w-0 flex-1 flex-col py-1.5 sm:flex-row sm:items-center sm:gap-2 sm:py-0">
              <span className="shrink-0 text-xs text-zinc-500 sm:text-sm">{t('contactEmailLabel')}</span>
              <span data-email className="min-w-0 select-all break-all font-medium">{CONTACT.email}</span>
            </div>
            <button type="button" onClick={copyEmail} className="-mr-2 min-h-[44px] shrink-0 rounded-full px-3 font-medium text-amber-deep hover:text-ink">
              {copied ? t('copiedShort') : t('copyShort')}
            </button>
          </div>
        ) : null}
      </div>
      {waHref ? (
        <div className="mt-4 border-t border-amber-line pt-3 text-sm leading-[1.6]">
          <h4 className="font-semibold">{t('afterTitle')}</h4>
          <ol className="mt-1.5 space-y-1.5 text-zinc-700">
            {[t('after1'), t('after2'), t('after3')].map((text, i) => (
              <li key={i} className="flex gap-2.5"><span className="tnum font-semibold text-amber-deep">{i + 1}</span>{text}</li>
            ))}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
