import { useState } from 'react';
import { BOOTH } from '../config/booth';
import { CONTACT } from '../config/contact';
import { useT } from '../i18n/LanguageContext';
import { ScanCode } from './ScanCode';

/** 報價完成後的下一步：WhatsApp 傳配置 + email / next step after a quote: WhatsApp the setup, or email */
/** scanText 是精簡版，給展覽的 QR code 用 / a shorter version for the booth QR code */
export function ContactCard({ quoteText, scanText }: { quoteText: string; scanText: string }) {
  const { t } = useT();
  const [copied, setCopied] = useState(false);
  const wa = CONTACT.whatsapp.replace(/\D/g, '');
  const link = (text: string) => (wa ? `https://wa.me/${wa}?text=${encodeURIComponent(text)}` : '');
  const waHref = link(`${t('waGreeting')}\n\n${quoteText}`);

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

  // 攤位平板上的按鈕會打開平板自己的 WhatsApp，所以改用 QR code 讓客人用自己的手機掃
  // a button here would open the tablet's own WhatsApp, so the customer scans with their phone instead
  if (BOOTH && wa) {
    return (
      <section aria-labelledby="contact-title" className="flex flex-col items-center gap-4 rounded-xl border border-amber-line bg-amber-soft p-4 sm:flex-row sm:gap-6">
        <ScanCode value={link(`${t('scanGreeting')}\n${scanText}`)} label={t('scanLabel')} />
        <div className="min-w-0 text-center sm:text-left">
          <h3 id="contact-title" className="font-display text-lg font-semibold tracking-[-0.02em]">{t('scanTitle')}</h3>
          <p className="mt-2 text-base leading-[1.6] text-zinc-700">{t('scanBody')}</p>
          <p className="tnum mt-3 select-all text-sm text-zinc-600">WhatsApp <span className="whitespace-nowrap">{CONTACT.whatsappLabel}</span></p>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="contact-title" className="rounded-xl border border-amber-line bg-amber-soft p-4">
      <h3 id="contact-title" className="font-display text-lg font-semibold tracking-[-0.02em]">{t('contactTitle')}</h3>
      <p className="mt-1 text-sm leading-[1.6] text-zinc-600">{t('contactBody')}</p>
      <div className="mt-3 flex flex-col gap-2.5">
        {waHref ? (
          <a
            href={waHref}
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
        ) : null}
        {waHref ? <p className="tnum select-all text-center text-sm text-zinc-600">{CONTACT.whatsappLabel}</p> : null}
        {CONTACT.email ? (
          <div className="flex min-h-[44px] items-center gap-2 rounded-full bg-white px-4 text-sm border border-amber-line">
            <span className="shrink-0 text-zinc-500">{t('contactEmailLabel')}</span>
            <span data-email className="min-w-0 flex-1 select-all truncate font-medium">{CONTACT.email}</span>
            <button type="button" onClick={copyEmail} className="-mr-2 min-h-[44px] shrink-0 rounded-full px-3 font-medium text-amber-deep hover:text-ink">
              {copied ? t('copiedShort') : t('copyShort')}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
