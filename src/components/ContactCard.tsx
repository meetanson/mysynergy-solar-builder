import { useState } from 'react';
import { CONTACT } from '../config/contact';
import { useT } from '../i18n/LanguageContext';

/** 報價完成後的下一步：WhatsApp 傳配置 + email / next step after a quote: WhatsApp the setup, or email */
export function ContactCard({ quoteText }: { quoteText: string }) {
  const { t } = useT();
  const [copied, setCopied] = useState(false);
  const wa = CONTACT.whatsapp.replace(/\D/g, '');
  const waHref = wa ? `https://wa.me/${wa}?text=${encodeURIComponent(`${t('waGreeting')}\n\n${quoteText}`)}` : '';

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
            className="ui inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-white hover:bg-zinc-800 active:scale-[0.98] active:bg-zinc-950"
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5 text-amber-bright" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M4 15.5l1-3.2A6.5 6.5 0 1 1 7.7 15l-3.7.5Z" strokeLinejoin="round" />
              <path d="M7.5 8.5h5M7.5 11h3" strokeLinecap="round" />
            </svg>
            {t('contactWhatsapp')}
          </a>
        ) : null}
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
