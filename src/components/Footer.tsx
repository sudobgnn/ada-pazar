import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LLink } from './LLink';
import { Logo } from './Logo';
import { categories } from '../data/taxonomy';
import { LANGS, switchLangPath, type Lang } from '../i18n/routes';

const NAMES: Record<Lang, string> = { tr: 'Türkçe', en: 'English', ru: 'Русский' };

export function Footer() {
  const { t } = useTranslation();
  const { pathname, search } = useLocation();
  const heading = 'mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/50';
  const link = 'text-sm text-white/80 hover:text-white';

  return (
    <footer className="mt-24 bg-ink text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">{t('footer.about')}</p>
        </div>
        <div>
          <h2 className={heading}>{t('footer.explore')}</h2>
          <ul className="space-y-2.5">
            {categories.map((c) => (
              <li key={c.slug}>
                <LLink routeKey="category" rest={[c.slug]} className={link}>
                  {t(`categories.${c.slug}`)}
                </LLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t('footer.forYou')}</h2>
          <ul className="space-y-2.5">
            <li><LLink routeKey="listings" className={link}>{t('nav.listings')}</LLink></li>
            <li><LLink routeKey="publish" className={link}>{t('nav.publish')}</LLink></li>
            <li><LLink routeKey="businesses" className={link}>{t('nav.businesses')}</LLink></li>
            <li><LLink routeKey="home" hash="trust" className={link}>{t('home.trust.title')}</LLink></li>
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t('footer.languages')}</h2>
          <ul className="space-y-2.5">
            {LANGS.map((l) => (
              <li key={l}>
                <Link to={`${switchLangPath(pathname, search, '', l)}`} lang={l} className={link}>
                  {NAMES[l]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} ADA PAZAR. {t('footer.rights')}</span>
          <span>{t('footer.devNote')}</span>
        </div>
      </div>
    </footer>
  );
}
