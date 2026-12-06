import { useLayoutEffect, type ReactElement } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Layout } from './components/Layout';
import { PrefsProvider } from './hooks/usePrefs';
import Home from './pages/Home';
import Listings from './pages/Listings';
import ListingDetail from './pages/ListingDetail';
import Publish from './pages/Publish';
import Auth from './pages/Auth';
import Messages from './pages/Messages';
import Favorites from './pages/Favorites';
import Notifications from './pages/Notifications';
import Dashboard from './pages/Dashboard';
import { BusinessDetail, BusinessList } from './pages/Businesses';
import NotFound from './pages/NotFound';
import { DEFAULT_LANG, LANG_STORAGE_KEY, buildPath, detectLanguage, isLang, resolveSegments, type Lang } from './i18n/routes';

/** /tr/ilanlar, /en/listings, /ru/obyavleniya ... one shell resolves the localized slug to a page. */
function LangShell() {
  const { lang, '*': splat } = useParams();
  const { i18n } = useTranslation();
  const { search, hash } = useLocation();

  const valid = isLang(lang);
  useLayoutEffect(() => {
    if (valid && i18n.language !== lang) i18n.changeLanguage(lang);
    if (valid) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        /* storage unavailable */
      }
    }
  }, [lang, valid, i18n]);

  if (!valid) return <Navigate to={`/${detectLanguage()}`} replace />;
  // Never render a page in a language other than the URL's.
  if (i18n.language !== lang) return null;

  const segments = (splat ?? '').split('/').filter(Boolean);
  const resolved = resolveSegments(lang as Lang, segments);

  if (resolved?.wrongLang) {
    return <Navigate to={`${buildPath(lang as Lang, resolved.key, resolved.rest)}${search}${hash}`} replace />;
  }

  let page: ReactElement;
  if (!resolved) page = <NotFound />;
  else if (resolved.key === 'home') page = <Home />;
  else {
    const rest = resolved.rest.map(decodeURIComponent);
    switch (resolved.key) {
      case 'listings': page = <Listings />; break;
      case 'category': page = <Listings key={rest.join('/')} rest={rest} />; break;
      case 'listing': page = rest[0] ? <ListingDetail id={rest[0]} /> : <NotFound />; break;
      case 'publish': page = <Publish />; break;
      case 'login': page = <Auth mode="login" />; break;
      case 'register': page = <Auth mode="register" />; break;
      case 'messages': page = <Messages />; break;
      case 'favorites': page = <Favorites />; break;
      case 'notifications': page = <Notifications />; break;
      case 'dashboard': page = <Dashboard />; break;
      case 'businesses': page = <BusinessList />; break;
      case 'business': page = rest[0] ? <BusinessDetail id={rest[0]} /> : <NotFound />; break;
      default: page = <NotFound />;
    }
  }

  return <Layout>{page}</Layout>;
}

function RootRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/${detectLanguage()}${search}`} replace />;
}

export default function App() {
  return (
    <PrefsProvider>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:lang/*" element={<LangShell />} />
        <Route path="*" element={<Navigate to={`/${DEFAULT_LANG}`} replace />} />
      </Routes>
    </PrefsProvider>
  );
}
