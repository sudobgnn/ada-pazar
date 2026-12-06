import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Heart, MessageSquare, User, Plus } from 'lucide-react';
import { LLink } from './LLink';
import { useLang } from '../hooks/useLang';
import { useUnreadCounts } from '../hooks/useUnreadCounts';
import { useCurrentUser } from '../lib/store';
import { buildPath, type RouteKey } from '../i18n/routes';

export function MobileBottomNav() {
  const { t } = useTranslation();
  const lang = useLang();
  const { pathname } = useLocation();
  const counts = useUnreadCounts();
  const user = useCurrentUser();

  const isActive = (key: RouteKey) => {
    const p = buildPath(lang, key);
    return key === 'home' ? pathname === p || pathname === `${p}/` : pathname.startsWith(p);
  };

  const item = (key: RouteKey, label: string, icon: React.ReactNode, count = 0) => (
    <LLink
      routeKey={key}
      aria-current={isActive(key) ? 'page' : undefined}
      className={`relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
        isActive(key) ? 'text-accent' : 'text-muted'
      }`}
    >
      {icon}
      <span>{label}</span>
      {count > 0 && (
        <span className="absolute right-[22%] top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </LLink>
  );

  return (
    <nav
      aria-label={t('nav.mobileNavigation')}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="mx-auto flex max-w-xl items-end">
        {item('home', t('nav.home'), <Home size={21} strokeWidth={1.7} aria-hidden="true" />)}
        {item('favorites', t('nav.favorites'), <Heart size={21} strokeWidth={1.7} aria-hidden="true" />)}
        <LLink routeKey="publish" aria-label={t('nav.publish')} className="flex flex-1 flex-col items-center pb-1.5">
          <span className="-mt-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg ring-4 ring-white">
            <Plus size={26} aria-hidden="true" />
          </span>
          <span className="mt-0.5 text-[11px] font-semibold text-accent">{t('nav.publish')}</span>
        </LLink>
        {item('messages', t('nav.messages'), <MessageSquare size={21} strokeWidth={1.7} aria-hidden="true" />, counts.messages)}
        {item(user ? 'dashboard' : 'login', t('nav.account'), <User size={21} strokeWidth={1.7} aria-hidden="true" />)}
      </div>
    </nav>
  );
}
