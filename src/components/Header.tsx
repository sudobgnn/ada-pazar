import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Bell, Heart, MapPin, MessageSquare, Plus, Search, User, X, ChevronDown } from 'lucide-react';
import { LLink, buildQuery } from './LLink';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SearchForm } from './SearchForm';
import { CategoryIcon } from './CategoryIcon';
import { categories, districts } from '../data/taxonomy';
import { usePrefs } from '../hooks/usePrefs';
import { useLang } from '../hooks/useLang';
import { useUnreadCounts } from '../hooks/useUnreadCounts';
import { useCurrentUser } from '../lib/store';
import { sellerName } from '../lib/listing';
import { buildPath, type RouteKey } from '../i18n/routes';

function Badge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
      {count > 99 ? '99+' : count}
    </span>
  );
}

function IconLink({ routeKey, label, count = 0, children }: { routeKey: RouteKey; label: string; count?: number; children: React.ReactNode }) {
  return (
    <LLink
      routeKey={routeKey}
      aria-label={count > 0 ? `${label} (${count})` : label}
      title={label}
      className="relative hidden h-11 w-11 items-center justify-center rounded text-ink hover:bg-sand lg:flex"
    >
      {children}
      <Badge count={count} />
    </LLink>
  );
}

function LocationSelector() {
  const { t } = useTranslation();
  const { district, setDistrict } = usePrefs();
  return (
    <label className="relative hidden h-11 items-center lg:flex">
      <span className="sr-only">{t('nav.location')}</span>
      <MapPin size={16} strokeWidth={1.6} className="pointer-events-none absolute left-2.5 text-accent" aria-hidden="true" />
      <select
        value={district}
        onChange={(e) => setDistrict(e.target.value)}
        className="h-11 max-w-[150px] cursor-pointer appearance-none truncate rounded bg-transparent pl-8 pr-6 text-sm font-medium text-ink hover:bg-sand"
      >
        <option value="">{t('nav.allDistricts')}</option>
        {districts.map((d) => (
          <option key={d.slug} value={d.slug}>
            {t(`districts.${d.slug}`)}
          </option>
        ))}
      </select>
      <ChevronDown size={14} className="pointer-events-none absolute right-2 text-muted" aria-hidden="true" />
    </label>
  );
}

function QuickSearch() {
  const { t } = useTranslation();
  const lang = useLang();
  const navigate = useNavigate();
  const { district } = usePrefs();
  const [q, setQ] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`${buildPath(lang, 'listings')}${buildQuery({ q: q.trim() || undefined, district: district || undefined })}`);
  };
  return (
    <form onSubmit={submit} role="search" className="relative hidden max-w-md flex-1 lg:block">
      <label>
        <span className="sr-only">{t('search.placeholder')}</span>
        <Search size={17} strokeWidth={1.6} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('search.placeholder')}
          className="h-11 w-full rounded border border-line bg-sand pl-10 pr-3 text-sm placeholder:text-muted focus:border-accent focus:bg-white"
        />
      </label>
    </form>
  );
}

export function Header() {
  const { t } = useTranslation();
  const counts = useUnreadCounts();
  const user = useCurrentUser();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSearchOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [searchOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container-x flex h-16 items-center gap-3 lg:gap-5">
        <LLink routeKey="home" aria-label="ADA PAZAR" className="shrink-0">
          <Logo />
        </LLink>

        <QuickSearch />

        <div className="ml-auto flex items-center gap-0.5 lg:gap-1">
          <LocationSelector />

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t('search.open')}
            className="flex h-11 w-11 items-center justify-center rounded text-ink hover:bg-sand lg:hidden"
          >
            <Search size={20} strokeWidth={1.6} aria-hidden="true" />
          </button>

          <LanguageSwitcher />

          <IconLink routeKey="favorites" label={t('nav.favorites')}>
            <Heart size={20} strokeWidth={1.6} aria-hidden="true" />
          </IconLink>
          <IconLink routeKey="messages" label={t('nav.messages')} count={counts.messages}>
            <MessageSquare size={20} strokeWidth={1.6} aria-hidden="true" />
          </IconLink>
          <IconLink routeKey="notifications" label={t('nav.notifications')} count={counts.notifications}>
            <Bell size={20} strokeWidth={1.6} aria-hidden="true" />
          </IconLink>

          {user ? (
            <LLink routeKey="dashboard" className="ml-1 hidden h-11 max-w-[160px] items-center gap-2 rounded px-2 text-sm font-semibold text-ink hover:bg-sand lg:inline-flex">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold uppercase text-accent">{sellerName(user, t).slice(0, 1)}</span>
              <span className="truncate">{sellerName(user, t)}</span>
            </LLink>
          ) : (
            <>
              <LLink routeKey="login" className="btn-outline ml-1 hidden lg:inline-flex">
                {t('nav.login')}
              </LLink>
              <LLink routeKey="register" className="hidden h-11 items-center px-2 text-sm font-semibold text-ink hover:text-accent xl:inline-flex">
                {t('nav.register')}
              </LLink>
            </>
          )}

          <LLink routeKey={user ? 'dashboard' : 'login'} aria-label={t('nav.account')} className="flex h-11 w-11 items-center justify-center rounded text-ink hover:bg-sand lg:hidden">
            <User size={20} strokeWidth={1.6} aria-hidden="true" />
          </LLink>

          <LLink routeKey="publish" className="btn-accent ml-1 hidden sm:inline-flex">
            <Plus size={18} aria-hidden="true" />
            {t('nav.publish')}
          </LLink>
        </div>
      </div>

      {/* Desktop category navigation with subcategory panels */}
      <nav aria-label={t('nav.categoryNavigation')} className="hidden border-t border-line lg:block">
        <ul className="container-x flex items-center gap-1">
          {categories.map((c) => (
            <li key={c.slug} className="group relative">
              <LLink
                routeKey="category"
                rest={[c.slug]}
                className="flex h-11 items-center gap-2 px-3 text-sm font-medium text-ink hover:text-accent"
              >
                <CategoryIcon name={c.icon} size={16} />
                {t(`categories.${c.slug}`)}
              </LLink>
              <div className="absolute left-0 top-full z-40 hidden w-[480px] grid-cols-2 gap-x-6 gap-y-0.5 rounded-b border border-t-0 border-line bg-white p-4 shadow-lg group-focus-within:grid group-hover:grid">
                {c.subs.map((s) => (
                  <LLink
                    key={s}
                    routeKey="category"
                    rest={[c.slug, s]}
                    className="rounded px-2 py-2 text-sm text-body hover:bg-sand hover:text-accent"
                  >
                    {t(`categories.${s}`)}
                  </LLink>
                ))}
              </div>
            </li>
          ))}
          <li className="ml-auto">
            <LLink routeKey="businesses" className="flex h-11 items-center px-3 text-sm font-medium text-ink hover:text-accent">
              {t('nav.businesses')}
            </LLink>
          </li>
        </ul>
      </nav>

      {/* Mobile category chips */}
      <nav aria-label={t('nav.categoryNavigation')} className="border-t border-line lg:hidden">
        <ul className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-2">
          {categories.map((c) => (
            <li key={c.slug} className="shrink-0">
              <LLink
                routeKey="category"
                rest={[c.slug]}
                className="flex h-9 items-center gap-1.5 rounded-full border border-line px-3.5 text-[13px] font-medium text-ink hover:border-ink"
              >
                <CategoryIcon name={c.icon} size={15} />
                {t(`categories.${c.slug}`)}
              </LLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile search sheet */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-white p-4 lg:hidden" role="dialog" aria-modal="true" aria-label={t('nav.search')}>
          <div className="mb-4 flex items-center justify-between">
            <span className="text-base font-semibold text-ink">{t('nav.search')}</span>
            <button type="button" onClick={() => setSearchOpen(false)} aria-label={t('search.close')} className="flex h-11 w-11 items-center justify-center rounded hover:bg-sand">
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <SearchForm onDone={() => setSearchOpen(false)} />
        </div>
      )}
    </header>
  );
}
