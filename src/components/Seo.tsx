import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { brand } from '../config/brand';
import { LANGS, switchLangPath, type Lang } from '../i18n/routes';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

/** Per-language title, description, canonical, hreflang and Open Graph metadata. */
export function Seo({ title, description }: { title?: string; description?: string }) {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const lang = i18n.language as Lang;

  useEffect(() => {
    const origin = brand.siteUrl || window.location.origin;
    const fullTitle = title ? `${title} | ${t('meta.titleSuffix')}` : t('meta.title');
    const desc = description ?? t('meta.description');
    document.title = fullTitle;
    document.documentElement.lang = lang;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', brand.name);
    setMeta('property', 'og:locale', { tr: 'tr_TR', en: 'en_GB', ru: 'ru_RU' }[lang]);
    setLink('canonical', `${origin}${pathname}`);
    for (const l of LANGS) {
      setLink('alternate', `${origin}${switchLangPath(pathname, '', '', l)}`, l);
    }
    setLink('alternate', `${origin}${switchLangPath(pathname, '', '', 'tr')}`, 'x-default');
    setMeta('property', 'og:url', `${origin}${pathname}`);
  }, [title, description, lang, pathname, t]);

  return null;
}
