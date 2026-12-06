import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Globe, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LANGS, switchLangPath, type Lang } from '../i18n/routes';
import { useLang } from '../hooks/useLang';

const LABELS: Record<Lang, string> = { tr: 'Türkçe', en: 'English', ru: 'Русский' };

/** Switches language while keeping the same page, listing id, query string and hash. */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const lang = useLang();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (to: Lang) => {
    setOpen(false);
    if (to !== lang) navigate(switchLangPath(pathname, search, hash, to));
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('nav.language')}
        className="flex h-11 items-center gap-1.5 rounded px-2.5 text-sm font-semibold text-ink hover:bg-sand"
      >
        <Globe size={18} strokeWidth={1.6} aria-hidden="true" />
        <span className="uppercase">{lang}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={t('nav.language')}
          className={`absolute z-50 mt-1 w-40 overflow-hidden rounded border border-line bg-white py-1 shadow-lg ${
            compact ? 'right-0' : 'right-0'
          }`}
        >
          {LANGS.map((l) => (
            <li key={l} role="option" aria-selected={l === lang}>
              <button
                type="button"
                onClick={() => choose(l)}
                lang={l}
                className="flex min-h-[44px] w-full items-center justify-between px-3 text-sm text-ink hover:bg-sand"
              >
                {LABELS[l]}
                {l === lang && <Check size={16} className="text-accent" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
