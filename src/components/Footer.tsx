import dusk from '../assets/dusk.svg?raw';
import { BOOTH } from '../config/booth';
import { COMPANY, CONTACT, SITE, SSM } from '../config/contact';
import { useT } from '../i18n/LanguageContext';
import { useTheme, withTheme } from '../lib/theme';
import { Logo } from './Header';

/** 頁尾和官網同一個夜景，兩個網站接得起來 / the same evening street as the main website */
export function Footer() {
  const { t, lang } = useT();
  const { picked } = useTheme();
  return (
    <footer className="mt-4">
      <div className="bg-gradient-to-b from-canvas via-dusk-mid to-dusk-low pt-28 sm:pt-36">
        <div aria-hidden="true" className="h-[clamp(120px,13vw,190px)] [&>svg]:block [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: dusk }} />
      </div>
      {/* 往上疊 1px，縮放時不露出底色 / overlaps by 1px so no seam shows at fractional sizes */}
      <div className="relative -mt-px bg-night text-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pb-11 pt-8 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <Logo className="-ml-1 h-12 w-auto" />
            <p className="mt-4 font-semibold">{COMPANY}</p>
            <p className="mt-1 text-sm text-[#B6C2D6]">{t('regNo', { n: SSM })}</p>
            <p className="text-sm text-[#B6C2D6]">Johor, Malaysia</p>
          </div>
          {/* 攤位平板不放離開的連結 / no links away on a booth tablet */}
          {!BOOTH && (
            <nav aria-label={COMPANY} className="-mx-3 flex flex-wrap text-[#B6C2D6]">
              <a href={withTheme(SITE[lang], picked)} className="ui inline-flex min-h-11 items-center rounded-full px-3 hover:text-white focus-visible:!outline-white">{t('mainSite')}</a>
              <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="ui inline-flex min-h-11 items-center rounded-full px-3 hover:text-white focus-visible:!outline-white">WhatsApp</a>
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
